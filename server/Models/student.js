const BaseUser = require("./baseUser.js");
const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  RollNo: String,
  Age: Number,
  Gender: { type: String, enum: ["Male", "Female"] },
  Parent: { type: mongoose.Schema.Types.ObjectId, ref: 'Parent' }
});

module.exports = BaseUser.discriminator('Student', StudentSchema);
