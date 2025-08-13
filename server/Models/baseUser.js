const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const baseOptions = {
  discriminatorKey: 'role',
  collection: 'users',
};

const BaseUserSchema = new mongoose.Schema({
  FullName: String,
  Email: { type: String, unique: true },
  Password: String,
  Phone: Number,
  status: {
    type: String,
    enum: ['inactive', 'active'],
    default: 'inactive'
  },
  dateOfJoin: {
    type: Date,
    default: Date.now
  }
}, baseOptions);



BaseUserSchema.pre('save', async function (next) {
  if (!this.isModified('Password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.Password = await bcrypt.hash(this.Password, salt);
  next();
});

BaseUserSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.Password);
};

module.exports = mongoose.model('BaseUser', BaseUserSchema);
