import FoodItem from "../models/foodItem.js";


// Food Item Controllers

// Get all food items
async function getAllFoodItems() {
    try {
      const result = await FoodItem.find({});
      return result;
    } catch (error) {
      throw error;
    }
  }
  
  // Get food item by ID
  async function getFoodItemById(id) {
    try {
      const result = await FoodItem.findById(id);
      return result;
    } catch (error) {
      throw error;
    }
  }
  
  // Add new food item
  async function addFoodItem(name, price, description, category, isAvailable) {
    try {
      const newFoodItem = new FoodItem({
        name: String(name),
        price: Number(price),
        description: String(description),
        category: String(category),
        isAvailable: Boolean(isAvailable)
      });
      const savedFoodItem = await newFoodItem.save();
      return savedFoodItem;
    } catch (error) {
      throw error;
    }
  }
  
  // Update food item
  async function updateFoodItem(id, updateFields) {
    try {
      const result = await FoodItem.findByIdAndUpdate(id, {
        $set: updateFields
      });
      return result;
    } catch (error) {
      throw error;
    }
  }
  
  // Delete food item
  async function deleteFoodItem(id) {
    try {
      const result = await FoodItem.findByIdAndDelete(id);
      return result;
    } catch (error) {
      throw error;
    }
  }

  export default {
    getAllFoodItems,
    getFoodItemById,
    addFoodItem,
    updateFoodItem,
    deleteFoodItem
  };