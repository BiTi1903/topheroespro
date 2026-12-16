import { createHash, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { FieldValue, type Firestore } from "firebase-admin/firestore";
import sharp from "sharp";
import { boardOf, IMAGE_LIMIT, PHOTO_LIMIT, RANK_PAGE, type BoardPage } from "@/data/rankings";
import { communityStore, CommunityError, currentMember, field, type Member } from "../lineups/members";
import { teamStanding } from "../lineups/standing";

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

function displayScore(value: number | null) {
  return value === null ? null : Math.round(value * 10) / 10;
}

// Firestore sorts this single indexed field by average, then voter count.
// Fixed-width components keep 10 above 9 and 100 voters above 99.
function photoOrder(points: number, votes: number) {
  const score = votes ? points / votes : 0;
  return score.toFixed(10).padStart(13,"0") + "-" + String(votes).padStart(12,"0");
}

async function photos(db: Firestore, requested: number, latest: boolean): Promise<BoardPage> {
  const collection = db.collection("communityFortresses");
  const [member,count] = await Promise.all([currentMember(db), collection.count().get()]);
  const total = count.data().count;
  const page = pageOf(requested,total);
  const offset = (page-1)*RANK_PAGE;
  const snapshot = await collection.orderBy(latest ? "createdAt" : "order","desc")
    .offset(offset).limit(RANK_PAGE).get();
  const personal = member && snapshot.size ? await db.getAll(...snapshot.docs.map(doc =>
    doc.ref.collection("ratings").doc(member.id))) : [];
  return {
    account:member?.displayName ?? null, total, page,
    entries:snapshot.docs.map((doc,i) => {
      const data = doc.data();
      return { kind:"photo", id:doc.id, title:data.title, author:data.author,
        own:data.ownerId === member?.id, score:personal[i]?.data()?.score ?? null,
        votes:data.votes, average:data.votes ? displayScore(data.points/data.votes) : null,
        rank:latest || !data.votes ? null : offset+i+1 };
    }),
  };
}

async function teams(db: Firestore, requested: number): Promise<BoardPage> {
  // Legacy teams have no ratingCount or ranking field. Sort the existing
  // ballots together before paging, without rewriting any community posts.
  const [member,snapshot] = await Promise.all([currentMember(db), db.collection("communityLineups")
    .select("title","author.displayName","slots","skins","createdAt","votes","points","ratingCount","totals").get()]);
  const ranked = snapshot.docs.map(doc => {
    const row = doc.data();
    return { id:doc.id, row, ...teamStanding(row) };
  }).sort((a,b) => (b.average ?? 0) - (a.average ?? 0) || b.votes - a.votes ||
    (b.row.createdAt?.toMillis() ?? 0) - (a.row.createdAt?.toMillis() ?? 0) || a.id.localeCompare(b.id));
  const page = pageOf(requested,ranked.length);
  const offset = (page-1)*RANK_PAGE;
  return {
    account:member?.displayName ?? null, total:ranked.length, page,
    entries:ranked.slice(offset,offset+RANK_PAGE).map(({id,row,votes,average},i) => ({
      kind:"team", id, title:row.title, author:row.author.displayName, slots:row.slots, skins:row.skins ?? {},
      votes, average:displayScore(average), rank:votes ? offset+i+1 : null,
    })),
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
      title, hash, author:member.displayName, ownerId:member.id, votes:0, points:0, order:photoOrder(0,0), createdAt:FieldValue.serverTimestamp(),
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
    tx.update(ref,{ votes, points, order:photoOrder(points,votes) });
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
