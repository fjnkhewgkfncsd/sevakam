import { Router } from "express";
import healthRoutes from "./health.routes.js";
import authRoutes from "./auth.routes.js";
import userInitRoutes from "./userInit.routes.js";
import providerRoutes from "./provider.routes.js";
import finderRoutes from "./finder.routes.js";
import categoryRoute from './category.routes.js';

const router = Router();

router.use("/health", healthRoutes);
router.use("/auth", authRoutes);
router.use("/providers", providerRoutes);
router.use("/users", userInitRoutes);
router.use("/finders", finderRoutes);
router.use("/categories",categoryRoute);

export default router;
