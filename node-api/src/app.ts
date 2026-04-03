import express, { type Express } from "express";
import helmet from "helmet";
import cors from "cors";
import pinoHttp from "pino-http";
import { randomUUID } from "node:crypto";
import { logger } from "./config/logger";
import { productsRoutes } from "./modules/products/products.routes";
import { errorMiddleware } from "./middlewares/error.middleware";
import { notFoundMiddleware } from "./middlewares/not-found.middleware";

export const app: Express = express();

app.use(express.json());
app.use(helmet());
app.use(cors());
app.use(
   pinoHttp({
      logger,
      genReqId: (req, res) => {
         const incomingRequestId = req.headers["x-request-id"];
         const requestId = Array.isArray(incomingRequestId)
            ? incomingRequestId[0]
            : incomingRequestId ?? randomUUID();

         res.setHeader("x-request-id", requestId);
         return requestId;
      },
      customLogLevel: (_req, res, err) => {
         if (res.statusCode >= 500 || err) return "error";
         if (res.statusCode >= 400) return "warn";
         return "info";
      },
   })
);

app.get("/health", (_req, res) => {
   res.status(200).json({ message: "OK" });
})

app.use("/products", productsRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);