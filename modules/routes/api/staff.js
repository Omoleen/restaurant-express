import express from "express";
const router = express.Router();
import staffFunctions from "../../functions/staff.js";

// Get all staff members
router.get("/", async (req, res) => {
  try {
    const staff = await staffFunctions.getAllStaff();
    res.json(staff);
  } catch (error) {
    console.error("Error fetching staff:", error);
    res.status(500).json({ error: "Failed to fetch staff members" });
  }
});

// Get a single staff member by ID
router.get("/:id", async (req, res) => {
  try {
    const staffMember = await staffFunctions.getStaffById(req.params.id);
    if (!staffMember) {
      return res.status(404).json({ error: "Staff member not found" });
    }
    res.json(staffMember);
  } catch (error) {
    console.error("Error fetching staff member:", error);
    res.status(500).json({ error: "Failed to fetch staff member" });
  }
});

// Create a new staff member
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, position } = req.body;
    const newStaffMember = await staffFunctions.addStaff(
      name,
      email,
      phone,
      position
    );
    res.status(201).json(newStaffMember);
  } catch (error) {
    console.error("Error creating staff member:", error);
    res.status(500).json({ error: "Failed to create staff member" });
  }
});

// Update a staff member
router.put("/:id", async (req, res) => {
  try {
    const { name, email, phone, position } = req.body;
    const updateFields = {
      name,
      email,
      phone,
      position,
    };
    const updatedStaffMember = await staffFunctions.updateStaff(
      req.params.id,
      updateFields
    );
    if (!updatedStaffMember) {
      return res.status(404).json({ error: "Staff member not found" });
    }
    res.json(updatedStaffMember);
  } catch (error) {
    console.error("Error updating staff member:", error);
    res.status(500).json({ error: "Failed to update staff member" });
  }
});

// Delete a staff member
router.delete("/:id", async (req, res) => {
  try {
    const result = await staffFunctions.deleteStaff(req.params.id);
    if (!result) {
      return res.status(404).json({ error: "Staff member not found" });
    }
    res.json({ message: "Staff member deleted successfully" });
  } catch (error) {
    console.error("Error deleting staff member:", error);
    res.status(500).json({ error: "Failed to delete staff member" });
  }
});

export default router; 