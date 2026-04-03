import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
   PORT: z.coerce.number().default(3000),
   DATABASE_URL: z.string(),
   NODE_ENV: z.enum(["development", "production"]).default("development"),
   POSTGRES_USER: z.string(),
   POSTGRES_PASSWORD: z.string(),
   POSTGRES_DB: z.string(),
   POSTGRES_PORT: z.coerce.number().default(5432),
   POSTGRES_HOST: z.string().default("localhost"),
});

export const env = envSchema.parse(process.env);