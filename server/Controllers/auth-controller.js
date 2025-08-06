const staffModel = require('../Models/StaffModel')
const studentModel = require('../Models/StudentModel')
const parentModel = require('../Models/ParentModelModel')
const bcrypt = require("bcrypt");



// REGISTER API ---------------> Staff (Only admin allowed)

const registerStaff = async (req, res) => {
  try {
    const {
      FullName,
      Email,
      Password,
      Phone,
      Gender,
      Role,
      typeOfUser,
      status
    } = req.body




  } catch (error) {}
}

// LOGIN API

const login = async (req, res) => {
  try {
    const { Email, Password } = req.body

    if (!req.body) {
      return res.status(404).json({ message: 'No credentials found' })
    }
    const findEmail = await staffModel.findOne({ Email: Email })
    if (!findEmail) {
      return res.status(404).json({ message: "User doesn't exist." })
    }

    const findAdmin = await staffModel.find
  } catch (error) {}
}
