import { cookies } from "next/headers";

export const AUTH_COOKIE = "capsule_auth";

// On ne stocke jamais le code en clair dans le cookie : juste un jeton fixe
// dérivé du secret serveur. Simple mais suffisant pour un site privé non indexé.
export function expectedToken(): string {
  const secret = process.env.ACCESS_CODE || "";
  return Buffer.from(`unlocked:${secret}`).toString("base64");
}

export function isAuthed(): boolean {
  const token = cookies().get(AUTH_COOKIE)?.value;
  return !!token && token === expectedToken();
}
