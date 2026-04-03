import { app } from "./app";
import { env } from "./config/env";
import { logger } from "./config/logger";

export function startServer(): void {
   app.listen(env.PORT, () => {
      logger.info({ port: env.PORT }, "Server is running");
   })
}

startServer();