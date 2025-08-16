import mongoose from "mongoose";

// Define Staff schema
const StaffSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  position: String,
});

const Staff = mongoose.model("Staff", StaffSchema);

export default Staff;