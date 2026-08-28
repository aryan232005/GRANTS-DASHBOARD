import jwt from "jsonwebtoken";

/**
 * Server-only JWT helper. Reads process.env.JWT_SECRET, which must be set
 * in .env.local (dev) or Vercel Project Settings (prod). Never import this
 * from a "use client" component.
 */

export type SessionPayload = {
  userId: string;
  email: string;
  name: string;
  role: string;
};

function getSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error(
      "JWT_SECRET is not set. Add it in .env.local (dev) or Vercel Project Settings (prod)."
    );
  }
  return secret;
}

export function signSession(payload: SessionPayload): string {
  return jwt.sign(payload, getSecret(), { expiresIn: "7d" });
}

export function verifySession(token: string): SessionPayload | null {
  try {
    return jwt.verify(token, getSecret()) as SessionPayload;
  } catch {
    return null;
  }
}
