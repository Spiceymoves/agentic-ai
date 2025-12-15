import { FastifyPluginAsync } from "fastify";

import { authRoutes } from "./auth";
import { healthzRoutes } from "./healthz";
import { versionRoutes } from "./version";

export const routes: FastifyPluginAsync = async (app) => {
  await app.register(healthzRoutes);
  await app.register(versionRoutes);
  await app.register(authRoutes, { prefix: "/auth" });
};
