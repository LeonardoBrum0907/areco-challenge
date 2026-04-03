import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../errors/app-error";
import { logger } from "../config/logger";

type PostgresError = {
   code?: string;
   constraint?: string;
   detail?: string;
};

export function errorMiddleware(
   err: unknown,
   req: Request,
   res: Response,
   _next: NextFunction
): void {
   const requestId = req.id ?? null;
   const context = {
      requestId,
      method: req.method,
      path: req.originalUrl,
   };

   if (err instanceof AppError) {
      req.log?.warn({ ...context, details: err.details }, err.message);
      res.status(err.statusCode).json({
         message: err.message,
         details: err.details ?? null,
         requestId,
      });
      return;
   }

   if (err instanceof ZodError) {
      const details = err.issues.map((issue) => ({
         path: issue.path.join("."),
         message: issue.message,
      }));

      req.log?.warn({ ...context, details }, "Request validation failed");
      res.status(422).json({
         message: "Validation failed",
         details,
         requestId,
      });
      return;
   }

   const postgresError = err as PostgresError;
   if (postgresError?.code === "23505") {
      req.log?.warn({ ...context, constraint: postgresError.constraint }, "Unique constraint violated");
      res.status(409).json({
         message: "Unique constraint violated",
         details: postgresError.detail ?? null,
         requestId,
      });
      return;
   }

   logger.error({ ...context, err }, "Unexpected error");
   res.status(500).json({
      message: "Internal server error",
      requestId,
   });
}