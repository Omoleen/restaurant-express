import express from "express";
const router = express.Router();

import foodItemRoutes from "./routes/foodItems.js";
import staffRoutes from "./routes/staff.js";

// Mount the modular routes
router.use("/food-items", foodItemRoutes);
router.use("/staff", staffRoutes);

// Default redirect to food items page
router.get("/", async (req, res) => {
  res.redirect("/admin/food-items");
});

export default router;
