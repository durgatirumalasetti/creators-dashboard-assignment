import "server-only";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DATA_DIR, table } from "@/server/db";

/**
 * Uploaded avatars: bytes go to `.data/avatars/<id>`, metadata to the local
 * JSON database (see db.ts). A real app would use object storage.
 */
interface AvatarRecord {
  type: string;
  bytes: ArrayBuffer;
}

interface AvatarMeta {
  type: string;
  size: number;
}

const AVATAR_DIR = path.join(DATA_DIR, "avatars");
const avatars = table<AvatarMeta>("avatars");

export function saveAvatar(record: AvatarRecord): string {
  const id = randomUUID();
  fs.mkdirSync(AVATAR_DIR, { recursive: true });
  fs.writeFileSync(path.join(AVATAR_DIR, id), Buffer.from(record.bytes));
  avatars.set(id, { type: record.type, size: record.bytes.byteLength });
  return id;
}

export function hasAvatar(id: string): boolean {
  return avatars.has(id);
}
