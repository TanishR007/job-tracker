import express from "express";
import cors from "cors";
import authRoutes from "./src/routes/auth.routes.js";
import { errorHandler } from "./src/middleware/error.middleware.js";
import applicationRoutes from "./src/routes/application.routes.js";
import dashboardRoutes from "./src/routes/dashboard.routes.js";
import resumeRoutes from "./src/routes/resume.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use(errorHandler);
app.use("/api/applications", applicationRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/resume", resumeRoutes);

export default app;