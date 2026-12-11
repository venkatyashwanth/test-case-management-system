import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.routes.js";
import { notFoundHandler } from "./middleware/notFound.middleware.js";
import { errorHandler } from "./middleware/errorHandler.middleware.js";

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());
app.use("/api", healthRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;