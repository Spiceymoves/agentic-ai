import Fastify from "fastify";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import {
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";

import { env } from "./lib/env";
import { authPlugin } from "./modules/auth/plugin";
import { routes } from "./routes";

export async function buildServer() {
  const app = Fastify({
    logger: {
      level: env.LOG_LEVEL,
    },
  }).withTypeProvider<ZodTypeProvider>();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(helmet);
  await app.register(rateLimit, {
    max: 100,
    timeWindow: "1 minute",
  });

  await app.register(authPlugin);
  await app.register(routes);

  return app;
}

async function start() {
  const app = await buildServer();

  try {
    await app.listen({
      port: env.PORT,
      host: env.HOST,
    });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

declare const require: NodeRequire | undefined;
declare const module: NodeModule | undefined;

if (typeof require !== "undefined" && typeof module !== "undefined" && require.main === module) {
  void start();
}
