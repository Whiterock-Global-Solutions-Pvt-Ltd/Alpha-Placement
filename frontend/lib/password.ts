import "server-only";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/* Password hashing with scrypt (built into Node). Stored as "scrypt$<salt>$<hash>". */

const KEYLEN = 64;

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("base64url");
  const hash = scryptSync(password, salt, KEYLEN).toString("base64url");
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password: string, stored: string) {
  const [scheme, salt, hash] = stored.split("$");
  if (scheme !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64url");
  const actual = scryptSync(password, salt, expected.length);
  return timingSafeEqual(expected, actual);
}

/** Compared against when an email is unknown, so a failed login takes the same time either way. */
export const DUMMY_HASH = hashPassword(randomBytes(12).toString("hex"));
