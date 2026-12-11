import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { AppError } from "../utils/AppError.js";

export const validateBody = (schema: ZodType): RequestHandler => {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const details = result.error.issues
        .map((issue) => {
          const path = issue.path.length > 0 ? issue.path.join(".") : "body";
          return `${path}: ${issue.message}`;
        })
        .join("; ");

      next(new AppError(`Request validation failed: ${details}`, 400));
      return;
    }

    req.body = result.data;
    next();
  };
};
