const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const staffSchema = new mongoose.Schema({
  FullName: {
    type: String
  },
  Email: {
    type: String
  },
  Password: {
    type: String
  },
  Phone: {
    type: Number
  },
  Gender: {
    type: String,
    enum: ['Male', 'Female', 'Other']
  },
  Role: {
    type: String
  },
  typeOfUser: {
    type: String,
    enum: ['admin', 'staff']
  },
  status: {
    type: String,
    enum: ['inactive', 'active'],
    default: 'inactive'
  },
  dateOfJoin: {
    type: Date,
    default: Date.now
  }
})

staffSchema.pre('save', async function (next) {
  if (!this.isModified('Password')) return next()

  var salt = await bcrypt.genSalt(10)
  var hashPassword = await bcrypt.hash(this.Password, salt);

  this.Password = hashPassword;
  next();
});

staffSchema.methods.comparePassword = async function (password) {
    // compare the password passed in the parameter with the stored password
    return bcrypt.compare(password, this.Password);
  };

const staffModel = new mongoose.model('Staff', staffSchema)

module.exports = staffModel
