import type { Request, Response } from "express";
import { sendSuccess } from "../utils/apiResponse.js";

export const getHealth = (_req: Request, res: Response): void => {
  sendSuccess(
    res,
    "TCMS Backend is running successfully!",
    { status: "healthy" },
  );
};
