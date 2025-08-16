import express from "express";
const router = express.Router();
import staffFunctions from "../functions/staff.js";

// Get all staff members
router.get("/", async (req, res) => {
  try {
    const staff = await staffFunctions.getAllStaff();
    res.render("staff", { staff });
  } catch (error) {
    console.log("error message: ", error);
    res.status(500).send("Something went wrong, check console for details");
  }
});

// Render form to add a new staff member
router.get("/add", (req, res) => {
  res.render("addStaff");
});

// Handle new staff member creation
router.post("/add", async (req, res) => {
  try {
    const { name, email, phone, position } = req.body;
    await staffFunctions.addStaff(name, email, phone, position);
    res.redirect("/admin/staff");
  } catch (error) {
    console.log("error message: ", error);
    res.status(500).send("Failed to add staff member");
  }
});

// Render update form with existing staff data
router.get("/update", async (req, res) => {
  try {
    const { id } = req.query;
    const staffMember = await staffFunctions.getStaffById(id);
    res.render("updateStaff", { staffMember });
  } catch (error) {
    console.log("Error fetching staff member:", error);
    res.status(500).send("Failed to load staff member");
  }
});

// Handle staff member update from submitted form data
router.post("/update", async (req, res) => {
  try {
    const { id, name, email, phone, position } = req.body;
    const updateFields = {
      name,
      email,
      phone,
      position
    };
    await staffFunctions.updateStaff(id, updateFields);
    res.redirect("/admin/staff");
  } catch (error) {
    console.log("error message: ", error);
    res.status(500).send("Failed to update staff member");
  }
});

// Delete staff member by id
router.post("/delete", async (req, res) => {
  try {
    const { id } = req.body;
    await staffFunctions.deleteStaff(id);
    res.redirect("/admin/staff");
  } catch (error) {
    console.error("Error deleting staff member:", error);
    res.status(500).send("Failed to delete staff member");
  }
});

export default router; 