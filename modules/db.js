import mongoose from "mongoose";

const dbUrl = `${process.env.MONGO_URI}${process.env.DB_NAME}`;

// Connect to MongoDB
await mongoose.connect(dbUrl);
import Staff from "./models/staff.js";
import FoodItem from "./models/foodItem.js";

// Initialize database with seed data
async function initialize() {
  try {
    // Clear existing data
    await Staff.deleteMany({});
    await FoodItem.deleteMany({});

    // Seed staff data with various positions
    const staffData = [
      // Management Team
      { name: "John Smith", email: "john@restaurant.com", phone: "555-0123", position: "General Manager" },
      { name: "Sarah Jones", email: "sarah@restaurant.com", phone: "555-0124", position: "Assistant Manager" },
      { name: "Michael Chen", email: "michael@restaurant.com", phone: "555-0125", position: "Floor Manager" },
      
      // Kitchen Staff
      { name: "Marco Rodriguez", email: "marco@restaurant.com", phone: "555-0126", position: "Executive Chef" },
      { name: "Julia Kim", email: "julia@restaurant.com", phone: "555-0127", position: "Sous Chef" },
      { name: "David Patel", email: "david@restaurant.com", phone: "555-0128", position: "Line Cook" },
      { name: "Emma Wilson", email: "emma@restaurant.com", phone: "555-0129", position: "Pastry Chef" },
      { name: "Carlos Santos", email: "carlos@restaurant.com", phone: "555-0130", position: "Prep Cook" },
      
      // Service Staff
      { name: "Sophie Martin", email: "sophie@restaurant.com", phone: "555-0131", position: "Head Server" },
      { name: "James Thompson", email: "james@restaurant.com", phone: "555-0132", position: "Server" },
      { name: "Lisa Anderson", email: "lisa@restaurant.com", phone: "555-0133", position: "Server" },
      { name: "Ryan O'Connor", email: "ryan@restaurant.com", phone: "555-0134", position: "Bartender" },
      { name: "Maria Garcia", email: "maria@restaurant.com", phone: "555-0135", position: "Host" },
      
      // Support Staff
      { name: "Tom Wilson", email: "tom@restaurant.com", phone: "555-0136", position: "Dishwasher" },
      { name: "Anna Lee", email: "anna@restaurant.com", phone: "555-0137", position: "Busser" }
    ];

    // Seed food items data with various categories
    const foodData = [
      // Appetizers
      {
        name: "Bruschetta",
        price: 9.99,
        description: "Grilled bread rubbed with garlic and topped with diced tomatoes, fresh basil, and olive oil",
        category: "Appetizer",
        isAvailable: true
      },
      {
        name: "Calamari Fritti",
        price: 14.99,
        description: "Crispy fried squid served with marinara sauce and lemon wedges",
        category: "Appetizer",
        isAvailable: true
      },
      {
        name: "Spinach Artichoke Dip",
        price: 12.99,
        description: "Creamy blend of spinach, artichokes, and melted cheeses served with tortilla chips",
        category: "Appetizer",
        isAvailable: true
      },
      
      // Salads
      {
        name: "Caesar Salad",
        price: 12.99,
        description: "Crisp romaine lettuce, croutons, parmesan cheese with classic caesar dressing",
        category: "Salad",
        isAvailable: true
      },
      {
        name: "Greek Salad",
        price: 13.99,
        description: "Mixed greens, feta cheese, olives, tomatoes, cucumbers with Greek dressing",
        category: "Salad",
        isAvailable: true
      },
      {
        name: "Quinoa Power Bowl",
        price: 15.99,
        description: "Quinoa, avocado, roasted vegetables, chickpeas with tahini dressing",
        category: "Salad",
        isAvailable: true
      },

      // Pizza
      {
        name: "Margherita Pizza",
        price: 18.99,
        description: "Fresh tomatoes, mozzarella, and basil",
        category: "Pizza",
        isAvailable: true
      },
      {
        name: "Pepperoni Supreme",
        price: 20.99,
        description: "Pepperoni, mushrooms, bell peppers, and extra cheese",
        category: "Pizza",
        isAvailable: true
      },
      {
        name: "BBQ Chicken Pizza",
        price: 21.99,
        description: "Grilled chicken, red onions, cilantro with BBQ sauce",
        category: "Pizza",
        isAvailable: true
      },

      // Pasta
      {
        name: "Spaghetti Carbonara",
        price: 16.99,
        description: "Pasta with eggs, cheese, pancetta and black pepper",
        category: "Pasta",
        isAvailable: true
      },
      {
        name: "Fettuccine Alfredo",
        price: 17.99,
        description: "Fettuccine pasta in creamy parmesan sauce",
        category: "Pasta",
        isAvailable: true
      },
      {
        name: "Penne Arrabbiata",
        price: 15.99,
        description: "Penne pasta in spicy tomato sauce with garlic and herbs",
        category: "Pasta",
        isAvailable: true
      },

      // Main Courses
      {
        name: "Grilled Salmon",
        price: 26.99,
        description: "Fresh Atlantic salmon with lemon butter sauce and seasonal vegetables",
        category: "Main Course",
        isAvailable: true
      },
      {
        name: "Filet Mignon",
        price: 34.99,
        description: "8oz beef tenderloin with red wine reduction and mashed potatoes",
        category: "Main Course",
        isAvailable: true
      },
      {
        name: "Chicken Marsala",
        price: 24.99,
        description: "Pan-seared chicken breast in marsala wine sauce with mushrooms",
        category: "Main Course",
        isAvailable: true
      },

      // Desserts
      {
        name: "Tiramisu",
        price: 8.99,
        description: "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone cream",
        category: "Dessert",
        isAvailable: true
      },
      {
        name: "Chocolate Lava Cake",
        price: 9.99,
        description: "Warm chocolate cake with molten center served with vanilla ice cream",
        category: "Dessert",
        isAvailable: true
      },
      {
        name: "New York Cheesecake",
        price: 8.99,
        description: "Classic cheesecake with graham cracker crust and berry compote",
        category: "Dessert",
        isAvailable: true
      },

      // Beverages
      {
        name: "Fresh Lemonade",
        price: 4.99,
        description: "House-made lemonade with fresh mint",
        category: "Beverage",
        isAvailable: true
      },
      {
        name: "Iced Tea",
        price: 3.99,
        description: "Fresh brewed black tea served over ice",
        category: "Beverage",
        isAvailable: true
      },
      {
        name: "Italian Soda",
        price: 4.99,
        description: "Sparkling water with your choice of flavored syrup",
        category: "Beverage",
        isAvailable: true
      }
    ];

    await Staff.insertMany(staffData);
    await FoodItem.insertMany(foodData);

    console.log("Database initialized with seed data");
  } catch (error) {
    console.error("Error initializing database:", error);
    throw error;
  }
}

// Export controller methods
export default {
  // Database initialization
  initialize,
};
