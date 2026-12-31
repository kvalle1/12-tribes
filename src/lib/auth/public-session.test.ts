import { describe, expect, it } from "vitest";
import { toPublicSession } from "./public-session";

describe("toPublicSession", () => {
  it("exposes only the allow-listed user fields and expiry", () => {
    const user = {
      id: "user-1",
      name: "Ada",
      email: "ada@example.com",
      image: null,
      emailVerified: new Date(),
      sessionToken: "secret",
    };

    expect(toPublicSession(new Date("2027-01-30T00:00:00Z"), user)).toEqual({
      user: {
        id: "user-1",
        name: "Ada",
        email: "ada@example.com",
        image: null,
      },
      expires: "2027-01-30T00:00:00.000Z",
    });
  });
});
