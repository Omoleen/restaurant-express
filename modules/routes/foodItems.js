import express from "express";
const router = express.Router();
import foodItemFunctions from "../functions/foodItem.js";

// Get all food items
router.get("/", async (req, res) => {
  try {
    const foodItems = await foodItemFunctions.getAllFoodItems();
    res.render("foodItems", { foodItems });
  } catch (error) {
    console.log("error message: ", error);
    res.status(500).send("Something went wrong, check console for details");
  }
});

// Render form for adding a new food item
router.get("/add", async (req, res) => {
  res.render("addFoodItem");
});

// Handle new food item creation from form submission
router.post("/add", async (req, res) => {
  try {
    const { name, price, description, category, isAvailable } = req.body;
    await foodItemFunctions.addFoodItem(name, price, description, category, isAvailable);
    res.redirect("/admin/food-items");
  } catch (error) {
    console.error("Error adding food item:", error);
    res.status(500).send("Failed to add food item");
  }
});

// Render update form pre-filled with existing food item data
router.get("/update", async (req, res) => {
  try {
    const { id } = req.query;
    const foodItem = await foodItemFunctions.getFoodItemById(id);
    res.render("updateFoodItem", { foodItem });
  } catch (error) {
    console.log("error message: ", error);
    res.status(500).send("Something went wrong, check console for details");
  }
});

// Process food item updates submitted from the form
router.post("/update", async (req, res) => {
  try {
    const { id, name, price, description, category, isAvailable } = req.body;
    const updateFields = {
      name,
      price: Number(price),
      description,
      category,
      isAvailable: Boolean(isAvailable)
    };
    await foodItemFunctions.updateFoodItem(id, updateFields);
    res.redirect("/admin/food-items");
  } catch (error) {
    console.log("error message: ", error);
    res.status(500).send("Could not update food item");
  }
});

// Delete a food item by its id
router.post("/delete", async (req, res) => {
  try {
    const { id } = req.query;
    await foodItemFunctions.deleteFoodItem(id);
    res.redirect("/admin/food-items");
  } catch (error) {
    console.log("error message: ", error);
    res.status(500).send("Something went wrong, check the console for details.");
  }
});

export default router; 