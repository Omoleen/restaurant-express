import express from "express";
const router = express.Router();

import foodItemRoutes from "./foodItems.js";
import staffRoutes from "./staff.js";

// Mount API routes
router.use("/food-items", foodItemRoutes);
router.use("/staff", staffRoutes);

export default router; 