import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import { cookies } from "next/headers";

export class CommunityError extends Error {
  constructor(public status: number, code: string) {
    super(code);
  }
}

export function communityStore() {
  const name = "lineup-community";
  const existing = getApps().find(app => app.name === name);
  if (existing) return getFirestore(existing);

  const key = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  const emulator = process.env.FIRESTORE_EMULATOR_HOST;
  const options = emulator
    ? { projectId: process.env.GCLOUD_PROJECT || "demo-topheroes" }
    : key ? { credential: cert(JSON.parse(key)) } : {};
  return getFirestore(initializeApp(options, name));
}

export const digest = (value: string) => createHash("sha256").update(value).digest("hex");

export function field(value: unknown, max: number, min = 1) {
  if (typeof value !== "string") throw new CommunityError(400, "invalid");
  const text = value.trim().normalize("NFC");
  if (text.length < min || text.length > max || /[\p{Cc}\p{Cf}]/u.test(text)) {
    throw new CommunityError(400, "invalid");
  }
  return text;
}

// Member sessions are separate from Firebase Auth, which is used by the admin studio.
const cookieName = "lineup_session";
const lifetime = 30 * 86400;
export type Member = { id: string; username: string; displayName: string };

export async function currentMember(db: Firestore): Promise<Member | null> {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;
  const session = (await db.collection("lineupSessions").doc(digest(token)).get()).data();
  if (!session || session.expiresAt.toMillis() <= Date.now()) return null;
  return session.member;
}

export async function signOut(db: Firestore) {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token) await db.collection("lineupSessions").doc(digest(token)).delete();
  jar.delete(cookieName);
}

function passwordHash(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 },
      (error, result) => error ? reject(error) : resolve(result));
  });
}

async function limitAttempts(db: Firestore, login: string) {
  const ref = db.collection("lineupAttempts").doc(digest(login));
  await db.runTransaction(async tx => {
    const attempts = (await tx.get(ref)).data();
    const now = Date.now();
    if (!attempts || attempts.expiresAt.toMillis() <= now) {
      tx.set(ref, { count: 1, expiresAt: new Date(now + 10 * 60_000) });
    } else if (attempts.count >= 12) {
      throw new CommunityError(429, "tooMany");
    } else {
      tx.update(ref, { count: attempts.count + 1 });
    }
  });
}

export async function authenticate(db: Firestore, input: Record<string, unknown>) {
  const login = field(input.login, 254).toLowerCase();
  const password = input.password;
  if (typeof password !== "string" || password.length < 6 || password.length > 128) {
    throw new CommunityError(400, "password");
  }
  const accounts = db.collection("lineupMembers");
  const names = db.collection("lineupNames");
  const token = randomBytes(32).toString("hex");
  const session = db.collection("lineupSessions").doc(digest(token));
  const expiresAt = new Date(Date.now() + lifetime * 1000);
  await limitAttempts(db, login);
  let member: Member;
  if (input.action === "register") {
    const username = field(input.username, 24, 3).toLowerCase();
    const displayName = field(input.displayName, 40, 2);
    if (!/^[a-z0-9_]{3,24}$/.test(username) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(login)) {
      throw new CommunityError(400, "invalid");
    }
    const account = accounts.doc(digest(login));
    const name = names.doc(digest(username));
    const salt = randomBytes(16).toString("hex");
    const hash = (await passwordHash(password, salt)).toString("hex");
    member = { id: randomBytes(16).toString("hex"), username, displayName };
    await db.runTransaction(async tx => {
      const [emailDoc, nameDoc] = await tx.getAll(account, name);
      if (emailDoc.exists || nameDoc.exists) throw new CommunityError(409, "taken");
      tx.create(account, { member, salt, hash });
      tx.create(name, { account: account.id, published: 0 });
      tx.create(session, { member, expiresAt });
      tx.delete(db.collection("lineupAttempts").doc(digest(login)));
    });
  } else {
    const id = login.includes("@") ? digest(login) : (await names.doc(digest(login)).get()).get("account");
    const account = id && (await accounts.doc(id).get()).data();
    const hash = await passwordHash(password, account?.salt ?? randomBytes(16).toString("hex"));
    if (!account || !timingSafeEqual(hash, Buffer.from(account.hash, "hex"))) {
      throw new CommunityError(401, "credentials");
    }
    member = account.member;
    const batch = db.batch();
    batch.create(session, { member, expiresAt });
    batch.delete(db.collection("lineupAttempts").doc(digest(login)));
    await batch.commit();
  }
  const jar = await cookies();
  jar.set(cookieName, token, {
    maxAge: lifetime, httpOnly: true, sameSite: "lax", path: "/",
    secure: process.env.NODE_ENV === "production",
  });
  return member;
}
