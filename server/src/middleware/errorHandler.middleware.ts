import type { ErrorRequestHandler } from "express";
import { AppError } from "../utils/AppError.js";

export const errorHandler: ErrorRequestHandler = (
  error,
  _req,
  res,
  next,
): void => {
  console.error(error);

  if (res.headersSent) {
    next(error);
    return;
  }

  const isAppError = error instanceof AppError;

  res.status(isAppError ? error.statusCode : 500).json({
    success: false,
    message: isAppError ? error.message : "Internal server error",
    data: null,
  });
};
