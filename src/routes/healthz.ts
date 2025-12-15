import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { ZodTypeProvider } from "fastify-type-provider-zod";

export const healthzRoutes: FastifyPluginAsync = async (app) => {
  const r = app.withTypeProvider<ZodTypeProvider>();

  r.get(
    "/healthz",
    {
      schema: {
        response: {
          200: z.object({
            ok: z.literal(true),
          }),
        },
      },
    },
    async () => ({ ok: true })
  );
};
