import jwt from "@fastify/jwt";
import { FastifyPluginAsync } from "fastify";

import { env } from "../../lib/env";

export const authPlugin: FastifyPluginAsync = async (app) => {
  await app.register(jwt, {
    secret: env.JWT_SECRET,
    sign: {
      expiresIn: "7d",
    },
  });

  app.decorate("authenticate", async (request) => {
    await request.jwtVerify();
  });
};
