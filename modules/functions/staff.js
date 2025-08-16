import Staff from "../models/staff.js";




// Staff Controllers

// Get all staff members
async function getAllStaff() {
    try {
      const result = await Staff.find({});
      return result;
    } catch (error) {
      throw error;
    }
  }
  
  // Get staff member by ID
  async function getStaffById(id) {
    try {
      const result = await Staff.findById(id);
      return result;
    } catch (error) {
      throw error;
    }
  }
  
  // Add new staff member
  async function addStaff(name, email, phone, position) {
    try {
      const newStaff = new Staff({
        name: String(name),
        email: String(email),
        phone: String(phone),
        position: String(position)
      });
      const savedStaff = await newStaff.save();
      return savedStaff;
    } catch (error) {
      throw error;
    }
  }
  
  // Update staff member
  async function updateStaff(id, updateFields) {
    try {
      const result = await Staff.findByIdAndUpdate(id, {
        $set: updateFields
      });
      return result;
    } catch (error) {
      throw error;
    }
  }
  
  // Delete staff member
  async function deleteStaff(id) {
    try {
      const result = await Staff.findByIdAndDelete(id);
      return result;
    } catch (error) {
      throw error;
    }
  }

  export default {
    getAllStaff,
    getStaffById,
    addStaff,
    updateStaff,
    deleteStaff
  };