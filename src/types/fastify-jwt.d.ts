import "@fastify/jwt";

import { AuthUser } from "../modules/auth/types";

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: AuthUser;
    user: AuthUser;
  }
}
