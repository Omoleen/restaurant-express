import "dotenv/config";
import express from "express";
import path from "path";
import cors from "cors";
import db from "./modules/db.js";

const __dirname = import.meta.dirname;
const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all routes
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Connect to MongoDB before starting the server
try {
  // Initialize with seed data
  await db.initialize();
} catch (error) {
  console.error('Failed to connect to MongoDB:', error);
  process.exit(1);
}

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// Import routers
import adminRouter from "./modules/router.js";
import apiRouter from "./modules/routes/api/index.js";

// Mount admin routes for web interface
app.use("/admin", adminRouter);

// Mount API routes
app.use("/api", apiRouter);

// Default redirect to admin interface
app.get("/", (req, res) => {
  res.redirect("/admin/food-items");
});

// Start the server and listen on configured port
app.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});
