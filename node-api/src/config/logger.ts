import pino from "pino";
import { env } from "./env";

export const logger = pino({
   level: env.NODE_ENV === "development" ? "debug" : "info",
   base: {
      service: "products-api",
   },
   redact: {
      paths: [
         "req.headers.authorization",
         "req.headers.cookie",
         "headers.authorization",
         "headers.cookie",
      ],
      censor: "[Redacted]",
   },
   transport:
      env.NODE_ENV === "development" ? {
         target: "pino-pretty",
         options: {
            colorize: true,
            ignore: "pid,hostname",
         },
      } : undefined,
})