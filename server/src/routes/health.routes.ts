import { Router } from "express";
import { getHealth } from "../controllers/health.controller.js";
import { AppError } from "../utils/AppError.js";
import { sendSuccess } from "../utils/apiResponse.js";

import { validateBody } from "../middleware/validateBody.middleware.js";
import { createTestCaseSchema } from "../validators/testCase.schema.js";

const healthRoutes = Router();

healthRoutes.get("/health", getHealth);

export default healthRoutes;