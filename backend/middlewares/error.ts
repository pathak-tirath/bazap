import type { NextFunction, Request, Response } from "express";
import logger from "../utils/logger.ts";

export const errorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const failure = error instanceof Error ? error : undefined;
  const errorType = failure && "type" in failure ? failure.type : undefined;

  if (!res.headersSent) {
    if (errorType === "entity.parse.failed" || errorType === "request.size.invalid") {
      return res.status(400).json({
        code: "INVALID_REQUEST_BODY",
        message: "Invalid request body",
      });
    }

    if (errorType === "entity.too.large" || errorType === "parameters.too.many") {
      return res.status(413).json({
        code: "REQUEST_BODY_TOO_LARGE",
        message: "Request body is too large",
      });
    }

    if (errorType === "encoding.unsupported" || errorType === "charset.unsupported") {
      return res.status(415).json({
        code: "UNSUPPORTED_REQUEST_BODY",
        message: "Unsupported request body encoding",
      });
    }
  }

  logger.error("Request failed", {
    method: req.method,
    path: `${req.baseUrl}${req.path}`,
    errorName: failure?.name,
    errorMessage: failure?.message ?? (typeof error === "string" ? error : "Unknown error"),
    stack: failure?.stack,
  });

  if (res.headersSent) {
    return next(error);
  }

  return res.status(500).json({
    code: "INTERNAL_ERROR",
    message: "Something went wrong!",
  });
};
