import crypto from "node:crypto";

import { FastifyPluginAsync } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

import { AuthUser } from "../modules/auth/types";

export const authRoutes: FastifyPluginAsync = async (app) => {
  const r = app.withTypeProvider<ZodTypeProvider>();

  r.post(
    "/login",
    {
      schema: {
        body: z.object({
          email: z.string().email(),
        }),
        response: {
          200: z.object({
            token: z.string(),
            user: z.object({
              id: z.string(),
              email: z.string().email(),
            }),
          }),
        },
      },
    },
    async (request) => {
      const user = {
        id: crypto.randomUUID(),
        email: request.body.email,
      };

      const token = app.jwt.sign({ sub: user.id, email: user.email } satisfies AuthUser);

      return { token, user };
    }
  );

  r.get(
    "/me",
    {
      preHandler: app.authenticate,
      schema: {
        response: {
          200: z.object({
            user: z.object({
              sub: z.string(),
              email: z.string().email(),
            }),
          }),
        },
      },
    },
    async (request) => ({ user: request.user })
  );
};
