import "dotenv/config";

import { z } from "zod";

const isTest = process.env.NODE_ENV === "test" || process.env.VITEST === "true";

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  HOST: z.string().default("0.0.0.0"),
  PORT: z.coerce.number().int().positive().default(3000),
  LOG_LEVEL: z
    .enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"])
    .default("info"),

  JWT_SECRET: z.string().min(16),

  DATABASE_URL: z.string().min(1),

  TWILIO_ACCOUNT_SID: z.string().optional(),
  TWILIO_AUTH_TOKEN: z.string().optional(),
  TWILIO_FROM_NUMBER: z.string().optional(),

  OPENAI_API_KEY: z.string().optional(),

  S3_ENDPOINT: z.string().optional(),
  S3_REGION: z.string().default("us-east-1"),
  S3_ACCESS_KEY_ID: z.string().optional(),
  S3_SECRET_ACCESS_KEY: z.string().optional(),
  S3_BUCKET: z.string().optional(),
});

const testDefaults = isTest
  ? {
      NODE_ENV: "test" as const,
      JWT_SECRET: "test-secret-test-secret",
      DATABASE_URL: "postgresql://user:pass@localhost:5432/remy?schema=public&connection_limit=1",
    }
  : {};

export const env = EnvSchema.parse({
  ...process.env,
  ...testDefaults,
});

export type Env = typeof env;
