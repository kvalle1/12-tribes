import type { Session } from "next-auth";

interface SessionUser {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

/**
 * The session as exposed to the browser via `/api/auth/session`. With database
 * sessions, Auth.js hands the `session` callback the raw row — including
 * `sessionToken`, the login credential its httpOnly cookie protects — so fields
 * are allow-listed here rather than passing that object through.
 */
export function toPublicSession(expires: Date, user: SessionUser): Session {
  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
    },
    expires: expires.toISOString(),
  };
}
