import { NextRequest, NextResponse } from "next/server";
import { FieldValue, type DocumentData, type Firestore, type Transaction } from "firebase-admin/firestore";
import { MAX_LINEUPS, mapScores, validVote, type CommunityTeam } from "@/data/community";
import { validSkins } from "@/data/lineupSkins";
import { millis, rankKey, teamStanding } from "./standing";
import { validSlots } from "@/data/lineups";
import { authenticate, communityStore, CommunityError, currentMember, digest, field, signOut, type Member } from "./members";

const pageSize = 9;

function teamId(id: unknown) {
  if (typeof id !== "string" || !/^[a-f0-9]{64}$/.test(id)) throw new CommunityError(400, "invalid");
  return id;
}

function teamView(id: string, team: DocumentData, memberId?: string, reaction?: DocumentData): CommunityTeam {
  const { votes, average } = teamStanding(team);
  const ballots = team.ratingCount ?? 0;
  return {
    id, title: team.title, slots: team.slots, skins: team.skins ?? {},
    author: { displayName: team.author.displayName },
    own: !!memberId && team.ownerId === memberId,
    hearts: team.hearts, liked: reaction?.liked ?? false,
    scores: reaction?.scores ?? null, votes,
    averages: ballots ? mapScores(key => Math.round(team.totals[key] / ballots) / 10) : null,
    average: average === null ? null : Math.round(average * 10) / 10,
    legacy: team.votes ? { votes: team.votes, average: Math.round(team.points * 10 / team.votes) / 10 } : null,
  };
}

// Serialize concurrent uploads on the member's existing unique name document.
// For accounts created before the limit, also count posts from the old schema.
async function publishedCount(db: Firestore, member: Member, tx?: Transaction) {
  const name = db.collection("lineupNames").doc(digest(member.username));
  const count = (tx ? await tx.get(name) : await name.get()).get("published");
  if (typeof count === "number") return count;
  const legacy = db.collection("communityLineups").where("author.username", "==", member.username).limit(MAX_LINEUPS);
  return (tx ? await tx.get(legacy) : await legacy.get()).size;
}

function failure(error: unknown) {
  if (error instanceof CommunityError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  console.error("Lineup store unavailable", error instanceof Error ? error.name : "Unknown error");
  return NextResponse.json({ error: "unavailable" }, { status: 503 });
}

export async function GET(request: NextRequest) {
  try {
    const db = communityStore();
    const member = await currentMember(db);
    const teams = db.collection("communityLineups");
    const cursor = request.nextUrl.searchParams.get("after");
    let query = teams.orderBy("createdAt", "desc").limit(pageSize + 1);
    if (cursor) {
      const last = await teams.doc(teamId(cursor)).get();
      if (!last.exists) throw new CommunityError(404, "missing");
      query = query.startAfter(last);
    }
    const snapshot = await query.get();
    const docs = snapshot.docs.slice(0, pageSize);
    // A shared lineup or a pending vote may be older than the latest page.
    const include = request.nextUrl.searchParams.get("include");
    if (include && !cursor && !docs.some(doc => doc.id === include)) {
      const linked = await teams.doc(teamId(include)).get();
      if (linked.exists) docs.unshift(linked as typeof docs[number]);
    }
    const reactions = member && docs.length
      ? await db.getAll(...docs.map(doc => doc.ref.collection("reactions").doc(member.id)))
      : [];
    return NextResponse.json({
      account: member && { displayName: member.displayName, published: await publishedCount(db, member) },
      teams: docs.map((doc, i) => teamView(doc.id, doc.data(), member?.id, reactions[i]?.data())),
      more: snapshot.size > pageSize,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    return failure(error);
  }
}

async function publish(db: Firestore, member: Member, input: Record<string, unknown>) {
  const title = field(input.title, 60);
  const slots = input.slots;
  const skins = input.skins ?? {};
  if (!validSlots(slots) || !validSkins(slots, skins)) throw new CommunityError(400, "invalid");
  const ref = db.collection("communityLineups").doc(digest(member.id + ":" + slots.join()));
  const team = {
    title, slots, skins, ownerId: member.id, author: { displayName: member.displayName },
    hearts: 0, points: 0, votes: 0, ratingCount: 0, rankKey: rankKey(null, 0, Date.now()),
    createdAt: FieldValue.serverTimestamp(),
  };
  return db.runTransaction(async tx => {
    const previous = await tx.get(ref);
    if (previous.exists) throw new CommunityError(409, "duplicate");
    const count = await publishedCount(db, member, tx);
    if (count >= MAX_LINEUPS) throw new CommunityError(409, "limit");
    tx.update(db.collection("lineupNames").doc(digest(member.username)), { published: count + 1 });
    tx.create(ref, team);
    return { team: teamView(ref.id, team, member.id), published: count + 1 };
  });
}

async function react(db: Firestore, memberId: string, input: Record<string, unknown>) {
  const ref = db.collection("communityLineups").doc(teamId(input.id));
  const personal = ref.collection("reactions").doc(memberId);
  return db.runTransaction(async tx => {
    const [snapshot, reaction] = await tx.getAll(ref, personal);
    const team = snapshot.data();
    if (!team) throw new CommunityError(404, "missing");
    const previous = reaction.data() ?? {};
    const next = { ...previous };
    if (input.action === "heart" && typeof input.liked === "boolean") {
      team.hearts += Number(input.liked) - Number(previous.liked ?? false);
      next.liked = input.liked;
      tx.update(ref, { hearts: team.hearts });
    } else if (input.action === "rate" && validVote(input.scores)) {
      // Same rule as the fortress board: owners cannot rate their own post.
      if (team.ownerId === memberId) throw new CommunityError(403, "own");
      const scores = input.scores;
      // Accumulate in integer tenths. Editing a ballot replaces all six contributions.
      team.totals = mapScores(key => (team.totals?.[key] ?? 0) +
        Math.round(scores[key] * 10) - Math.round((previous.scores?.[key] ?? 0) * 10));
      team.ratingCount = (team.ratingCount ?? 0) + (previous.scores ? 0 : 1);
      if (previous.score != null) {
        // An old one-number vote has no per-metric meaning. Retire it only on re-vote.
        team.points -= previous.score;
        team.votes--;
        delete next.score;
      }
      next.scores = scores;
      const { votes, average } = teamStanding(team);
      tx.update(ref, { totals: team.totals, ratingCount: team.ratingCount, votes: team.votes, points: team.points,
        rankKey: rankKey(average, votes, millis(team.createdAt)) });
    } else {
      throw new CommunityError(400, "invalid");
    }
    if (!next.liked && !next.scores && next.score == null) tx.delete(personal);
    else tx.set(personal, next);
    return teamView(ref.id, team, memberId, next);
  });
}

export async function POST(request: NextRequest) {
  try {
    if (request.headers.get("sec-fetch-site") === "cross-site" ||
        request.headers.get("content-type")?.split(";")[0] !== "application/json") {
      throw new CommunityError(403, "invalid");
    }
    const input = await request.json().catch(() => null);
    if (!input || typeof input !== "object") throw new CommunityError(400, "invalid");
    const db = communityStore();
    if (input.action === "register" || input.action === "login") {
      const { displayName } = await authenticate(db, input);
      return NextResponse.json({ displayName });
    }
    if (input.action === "logout") {
      await signOut(db);
      return NextResponse.json({});
    }
    const member = await currentMember(db);
    if (!member) throw new CommunityError(401, "login");
    if (input.action === "publish") return NextResponse.json(await publish(db, member, input));
    return NextResponse.json(await react(db, member.id, input));
  } catch (error) {
    return failure(error);
  }
}
