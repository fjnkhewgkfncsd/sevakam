import { Router } from "express";
import healthRoutes from "./health.routes.js";
import authRoutes from "./auth.routes.js";
import userInitRoutes from "./userInit.routes.js";
import providerRoutes from "./provider.routes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/auth", authRoutes);
router.use("/provider", providerRoutes);
router.use("/users", userInitRoutes);

export default router;
