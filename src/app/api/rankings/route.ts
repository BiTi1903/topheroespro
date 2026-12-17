import { createHash, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { FieldValue, type Firestore } from "firebase-admin/firestore";
import sharp from "sharp";
import { boardOf, IMAGE_LIMIT, MIN_VOTES, PHOTO_LIMIT, RANK_PAGE, rankScore, tenth, type BoardPage } from "@/data/rankings";
import { communityStore, CommunityError, currentMember, field, type Member } from "../lineups/members";
import { millis, rankKey, teamStanding } from "../lineups/standing";
import { ensureRankKeys } from "./backfill";

const privateHeaders = { "Cache-Control": "private, no-store" };

function checkId(id: unknown) {
  if (typeof id !== "string" || !/^[a-f0-9]{64}$/.test(id)) throw new CommunityError(400, "invalid");
  return id;
}

function failure(error: unknown) {
  if (error instanceof CommunityError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  console.error("Rankings unavailable", error instanceof Error ? error.name : "Unknown error");
  return NextResponse.json({ error: "unavailable" }, { status: 503 });
}

function pageOf(requested: number, count: number) {
  return Math.max(1, Math.min(Math.floor(requested || 1), Math.ceil(count / RANK_PAGE)));
}

async function board(db: Firestore, name: "communityFortresses" | "communityLineups", requested: number, latest: boolean) {
  await ensureRankKeys(db);
  const collection = db.collection(name);
  const [member, count] = await Promise.all([currentMember(db), collection.count().get()]);
  const total = count.data().count;
  const page = pageOf(requested, total);
  const offset = (page - 1) * RANK_PAGE;
  // Only the requested page is read: rankKey is precomputed on every write.
  const snapshot = await collection.orderBy(latest ? "createdAt" : "rankKey", "desc").offset(offset).limit(RANK_PAGE).get();
  return { member, total, page, offset, docs: snapshot.docs };
}

function standing(average: number | null, votes: number, place: number | null) {
  const ranked = votes >= MIN_VOTES;
  return { votes, average: tenth(average), score: ranked ? tenth(rankScore(average, votes)) : null, rank: ranked ? place : null };
}

async function photos(db: Firestore, requested: number, latest: boolean): Promise<BoardPage> {
  const { member, total, page, offset, docs } = await board(db, "communityFortresses", requested, latest);
  const personal = member && docs.length ? await db.getAll(...docs.map(doc =>
    doc.ref.collection("ratings").doc(member.id))) : [];
  return {
    account: member?.displayName ?? null, total, page,
    entries: docs.map((doc, i) => {
      const data = doc.data();
      return { kind: "photo", id: doc.id, title: data.title, author: data.author,
        own: data.ownerId === member?.id, mine: personal[i]?.data()?.score ?? null,
        ...standing(data.votes ? data.points / data.votes : null, data.votes, latest ? null : offset + i + 1) };
    }),
  };
}

async function teams(db: Firestore, requested: number): Promise<BoardPage> {
  const { member, total, page, offset, docs } = await board(db, "communityLineups", requested, false);
  return {
    account: member?.displayName ?? null, total, page,
    entries: docs.map((doc, i) => {
      const row = doc.data();
      const { votes, average } = teamStanding(row);
      return { kind: "team", id: doc.id, title: row.title, author: row.author.displayName, slots: row.slots,
        skins: row.skins ?? {}, ...standing(average, votes, offset + i + 1) };
    }),
  };
}

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const db = communityStore();
    if (params.has("image")) {
      const collection = params.has("thumb") ? "fortressPreviews" : "fortressImages";
      const data = (await db.collection(collection).doc(checkId(params.get("image"))).get()).data();
      if (!data) throw new CommunityError(404, "missing");
      return new Response(new Uint8Array(data.bytes), { headers: {
        "Content-Type": "image/webp", "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=300",
      } });
    }

    const mode = boardOf(params.get("muc"));
    const requested = Number(params.get("page"));
    const result = mode === "doi-hinh" ? await teams(db,requested) : await photos(db,requested,mode === "latest");
    return NextResponse.json(result, { headers:privateHeaders });
  } catch (error) {
    return failure(error);
  }
}

async function render(file: File) {
  if (!file.size || file.size > IMAGE_LIMIT) throw new CommunityError(413, "size");
  try {
    const source = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 24000000 });
    const meta = await source.metadata();
    if (!["jpeg","png","webp"].includes(meta.format) || (meta.pages ?? 1) > 1) throw Error();
    // Re-encode without location or other metadata. Each blob fits a separate Firestore document.
    const encode = (size: number, quality: number) => source.clone().rotate()
      .resize(size,size,{ fit:"inside", withoutEnlargement:true }).webp({ quality }).toBuffer();
    let image = await encode(2048, 88);
    if (image.length > 950000) image = await encode(1600, 79);
    if (image.length > 950000) image = await encode(1200, 72);
    if (image.length > 950000) throw new CommunityError(413,"size");
    return { image, thumb:await encode(640, 82) };
  } catch (error) {
    if (error instanceof CommunityError) throw error;
    throw new CommunityError(400, "image");
  }
}

async function publish(db: Firestore, member: Member, request: NextRequest) {
  if (Number(request.headers.get("content-length")) > IMAGE_LIMIT + 16384) throw new CommunityError(413,"size");
  const form = await request.formData().catch(() => null);
  const title = field(form?.get("title"),60);
  const file = form?.get("file");
  if (!file || typeof file === "string") throw new CommunityError(400,"image");
  const { image, thumb } = await render(file);
  const hash = createHash("sha256").update(image).digest("hex");
  const id = randomBytes(32).toString("hex");
  const album = db.collection("fortressAlbums").doc(member.id);
  await db.runTransaction(async tx => {
    const photos = (await tx.get(album)).data() ?? {};
    if (photos[hash]) throw new CommunityError(409, "duplicate");
    if (Object.keys(photos).length >= PHOTO_LIMIT) throw new CommunityError(409, "limit");
    tx.set(album, { ...photos, [hash]:id });
    tx.create(db.collection("communityFortresses").doc(id), {
      title, hash, author:member.displayName, ownerId:member.id, votes:0, points:0, rankKey:rankKey(null,0,Date.now()), createdAt:FieldValue.serverTimestamp(),
    });
    tx.create(db.collection("fortressImages").doc(id), { bytes:image });
    tx.create(db.collection("fortressPreviews").doc(id), { bytes:thumb });
  });
  return { id };
}

async function update(db: Firestore, member: Member, input: Record<string, unknown>) {
  const id = checkId(input?.id);
  const ref = db.collection("communityFortresses").doc(id);
  const personal = ref.collection("ratings").doc(member.id);
  const result = await db.runTransaction(async tx => {
    const data = (await tx.get(ref)).data();
    if (!data) throw new CommunityError(404,"missing");
    if (input.action === "delete") {
      if (data.ownerId !== member.id) throw new CommunityError(403,"denied");
      tx.update(db.collection("fortressAlbums").doc(member.id), { [data.hash]: FieldValue.delete() });
      tx.delete(ref);
      tx.delete(db.collection("fortressImages").doc(id));
      tx.delete(db.collection("fortressPreviews").doc(id));
      return { id };
    }
    const score = input.score;
    if (input.action !== "rate" || typeof score !== "number" || !Number.isInteger(score) || score < 1 || score > 10)
      throw new CommunityError(400,"invalid");
    if (data.ownerId === member.id) throw new CommunityError(403,"own");
    const previous = await tx.get(personal);
    const votes = data.votes + (previous.exists ? 0 : 1);
    const points = data.points + score - (previous.data()?.score ?? 0);
    tx.set(personal,{ score });
    tx.update(ref,{ votes, points, rankKey:rankKey(points/votes,votes,millis(data.createdAt)) });
    return { id, votes, average:Math.round(points*10/votes)/10 };
  });
  if (input.action === "delete") await db.recursiveDelete(ref.collection("ratings"));
  return result;
}

export async function POST(request: NextRequest) {
  try {
    if (request.headers.get("sec-fetch-site") === "cross-site") throw new CommunityError(403,"denied");
    const db = communityStore();
    const member = await currentMember(db);
    if (!member) throw new CommunityError(401,"login");
    const type = request.headers.get("content-type")?.split(";")[0];
    if (type === "multipart/form-data") return NextResponse.json(await publish(db,member,request),{status:201});
    if (type !== "application/json") throw new CommunityError(400, "invalid");
    return NextResponse.json(await update(db,member,await request.json().catch(() => null)));
  } catch (error) {
    return failure(error);
  }
}
