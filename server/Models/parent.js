const BaseUser = require("./baseUser.js");
const mongoose = require("mongoose");

const ParentSchema = new mongoose.Schema({
  children: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }]
});

module.exports = BaseUser.discriminator('Parent', ParentSchema);
