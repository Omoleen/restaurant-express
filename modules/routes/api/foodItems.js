import express from "express";
const router = express.Router();
import foodItemFunctions from "../../functions/foodItem.js";

// Get all food items
router.get("/", async (req, res) => {
  try {
    const foodItems = await foodItemFunctions.getAllFoodItems();
    res.json(foodItems);
  } catch (error) {
    console.error("Error fetching food items:", error);
    res.status(500).json({ error: "Failed to fetch food items" });
  }
});

// Get a single food item by ID
router.get("/:id", async (req, res) => {
  try {
    const foodItem = await foodItemFunctions.getFoodItemById(req.params.id);
    if (!foodItem) {
      return res.status(404).json({ error: "Food item not found" });
    }
    res.json(foodItem);
  } catch (error) {
    console.error("Error fetching food item:", error);
    res.status(500).json({ error: "Failed to fetch food item" });
  }
});

// Create a new food item
router.post("/", async (req, res) => {
  try {
    const { name, price, description, category, isAvailable } = req.body;
    const newFoodItem = await foodItemFunctions.addFoodItem(
      name,
      price,
      description,
      category,
      isAvailable
    );
    res.status(201).json(newFoodItem);
  } catch (error) {
    console.error("Error creating food item:", error);
    res.status(500).json({ error: "Failed to create food item" });
  }
});

// Update a food item
router.put("/:id", async (req, res) => {
  try {
    const { name, price, description, category, isAvailable } = req.body;
    const updateFields = {
      name,
      price: Number(price),
      description,
      category,
      isAvailable: Boolean(isAvailable),
    };
    const updatedFoodItem = await foodItemFunctions.updateFoodItem(
      req.params.id,
      updateFields
    );
    if (!updatedFoodItem) {
      return res.status(404).json({ error: "Food item not found" });
    }
    res.json(updatedFoodItem);
  } catch (error) {
    console.error("Error updating food item:", error);
    res.status(500).json({ error: "Failed to update food item" });
  }
});

// Delete a food item
router.delete("/:id", async (req, res) => {
  try {
    const result = await foodItemFunctions.deleteFoodItem(req.params.id);
    if (!result) {
      return res.status(404).json({ error: "Food item not found" });
    }
    res.json({ message: "Food item deleted successfully" });
  } catch (error) {
    console.error("Error deleting food item:", error);
    res.status(500).json({ error: "Failed to delete food item" });
  }
});

export default router; 