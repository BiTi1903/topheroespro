import { NextRequest, NextResponse } from "next/server";
import { FieldValue, type DocumentData, type Firestore } from "firebase-admin/firestore";
import { validSlots } from "@/data/lineups";
import { authenticate, communityStore, CommunityError, currentMember, digest, field, signOut, type Member } from "./members";

const pageSize = 9;

function teamId(id: unknown) {
  if (typeof id !== "string" || !/^[a-f0-9]{64}$/.test(id)) throw new CommunityError(400, "invalid");
  return id;
}

function teamView(id: string, team: DocumentData, reaction?: DocumentData) {
  return {
    id, title: team.title, slots: team.slots, author: team.author,
    hearts: team.hearts, liked: reaction?.liked ?? false,
    score: reaction?.score ?? null, votes: team.votes,
    average: team.votes ? Math.round(team.points * 10 / team.votes) / 10 : null,
  };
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
      account: member && { username: member.username, displayName: member.displayName },
      teams: docs.map((doc, i) => teamView(doc.id, doc.data(), reactions[i]?.data())),
      more: snapshot.size > pageSize,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    return failure(error);
  }
}

async function publish(db: Firestore, member: Member, input: Record<string, unknown>) {
  const title = field(input.title, 60);
  const slots = input.slots;
  if (!validSlots(slots)) throw new CommunityError(400, "invalid");
  const ref = db.collection("communityLineups").doc(digest(member.id + ":" + slots.join()));
  const team = {
    title, slots, author: { username: member.username, displayName: member.displayName },
    hearts: 0, points: 0, votes: 0, createdAt: FieldValue.serverTimestamp(),
  };
  return db.runTransaction(async tx => {
    const previous = await tx.get(ref);
    if (previous.exists) throw new CommunityError(409, "duplicate");
    tx.create(ref, team);
    return teamView(ref.id, team);
  });
}

async function react(db: Firestore, memberId: string, input: Record<string, unknown>) {
  const ref = db.collection("communityLineups").doc(teamId(input.id));
  const personal = ref.collection("reactions").doc(memberId);
  return db.runTransaction(async tx => {
    const [snapshot, reaction] = await tx.getAll(ref, personal);
    const team = snapshot.data();
    if (!team) throw new CommunityError(404, "missing");
    const previous = reaction.data();
    let liked = previous?.liked ?? false;
    let score = previous?.score ?? null;
    // Store the desired state, so replaying the same vote or heart has no extra effect.
    if (input.action === "heart" && typeof input.liked === "boolean") {
      team.hearts += Number(input.liked) - Number(liked);
      liked = input.liked;
    } else if (input.action === "rate" && typeof input.score === "number" &&
      Number.isInteger(input.score) && input.score >= 1 && input.score <= 10) {
      team.points += input.score - (score ?? 0);
      if (score === null) team.votes++;
      score = input.score;
    } else {
      throw new CommunityError(400, "invalid");
    }
    tx.update(ref, { hearts: team.hearts, votes: team.votes, points: team.points });
    if (!liked && score === null) tx.delete(personal);
    else tx.set(personal, { score, liked });
    return teamView(ref.id, team, { score, liked });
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
      const { username, displayName } = await authenticate(db, input);
      return NextResponse.json({ username, displayName });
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
