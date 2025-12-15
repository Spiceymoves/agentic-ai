import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { buildServer } from "../src/server";

describe("routes", () => {
  const appPromise = buildServer();

  beforeAll(async () => {
    const app = await appPromise;
    await app.ready();
  });

  afterAll(async () => {
    const app = await appPromise;
    await app.close();
  });

  it("GET /healthz", async () => {
    const app = await appPromise;
    const res = await app.inject({ method: "GET", url: "/healthz" });

    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ ok: true });
  });

  it("GET /version", async () => {
    const app = await appPromise;
    const res = await app.inject({ method: "GET", url: "/version" });

    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({
      name: expect.any(String),
      version: expect.any(String),
    });
  });

  it("auth flow: login -> me", async () => {
    const app = await appPromise;

    const meUnauthed = await app.inject({ method: "GET", url: "/auth/me" });
    expect(meUnauthed.statusCode).toBe(401);

    const login = await app.inject({
      method: "POST",
      url: "/auth/login",
      payload: { email: "test@example.com" },
    });

    expect(login.statusCode).toBe(200);
    const { token } = login.json() as { token: string };

    const me = await app.inject({
      method: "GET",
      url: "/auth/me",
      headers: {
        authorization: `Bearer ${token}`,
      },
    });

    expect(me.statusCode).toBe(200);
    expect(me.json()).toMatchObject({
      user: {
        sub: expect.any(String),
        email: "test@example.com",
      },
    });
  });
});
