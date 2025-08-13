const BaseUser = require("./baseUser.js");
const mongoose = require("mongoose");

const StaffSchema = new mongoose.Schema({
  Salary: Number,
  typeOfUser: {
    type: String,
    enum: [
      'admin', 'principal', 'vice_principal', 'teacher', 'assistant_teacher',
      'counselor', 'librarian', 'accountant', 'receptionist', 'lab_assistant',
      'maintenance', 'security', 'nurse'
    ]
  }
});

module.exports = BaseUser.discriminator('Staff', StaffSchema);
