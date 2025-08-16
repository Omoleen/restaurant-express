import mongoose from "mongoose";

// Define FoodItem schema
const FoodItemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  category: String,
  isAvailable: Boolean,
});

const FoodItem = mongoose.model("FoodItem", FoodItemSchema);

export default FoodItem;