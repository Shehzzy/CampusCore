const staff = require('../Models/staff')
const student = require('../Models/student')
const parent = require('../Models/parent')
const jwt = require('jsonwebtoken')

// REGISTER API ---------------> Staff (Only admin allowed)

const registerStaff = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(404).json({ message: 'No data found' })
    }
    const {
      FullName,
      Email,
      Password,
      Phone,
      Gender,
      // Role,
      Salary,
      typeOfUser,
      status
    } = req.body

    const findUser = await staff.findOne({ Email: Email })

    if (findUser) {
      return res.status(500).json({ message: 'User already exists.' })
    }
    const createStaff = await staff.create({
      FullName,
      Email,
      Password,
      Phone,
      Gender,
      Salary,
      typeOfUser,
      status
    })

    if (!createStaff) {
      return res
        .status(404)
        .json({ message: 'An error occured while saving data' })
    }

    return res.status(200).json({
      message: 'User registered successfully.',
      createStaff,
      token: generateToken(
        createStaff._id,
        createStaff.FullName,
        createStaff.typeOfUser
      )
    })
  } catch (error) {
    console.error('INTERNAL SERVER ERROR', error.message)
  }
}

// LOGIN API  --------------> For All (Student, Staff, Parent)

const login = async (req, res) => {
  try {
    const { Email, Password, Role } = req.body;

    if (!Email || !Password || !Role ) {
      return res.status(404).json({ message: 'No credentials found' });
    }

    let Model

    if (Role === 'Staff') {
      Model = staff
    } else if (Role === 'Student') {
      Model = student
    } else if (Role === 'Parent') {
      Model = parent
    } else {
      return res.status(400).json({ message: 'Invalid role' })
    }

    const user = await Model.findOne({ Email: Email })

    if (!user) {
      return res.status(404).json({ message: 'Invalid credentials' })
    }

    const isMatch = await user.comparePassword(Password)

    if (!isMatch) {
      return res.status(404).json({ message: 'Invalid credentials' })
    }

    return res.status(200).json({message:"Login successfull", user, token: generateToken(user._id, user.FullName, user.typeOfUser)});


  } catch (error) {

    console.error("Internal server error", error.message);
    return res.status(404).json({ message: 'Internal server errror' });


  }
}

// REGISTER PARENTS API -------------> They can register themselves 



// GENERATE TOKEN FUNCTION
const generateToken = (id, fname, typeOfUser) => {
  const token = jwt.sign(
    {
      staffId: id,
      FullName: fname,
      role: typeOfUser
    },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  )

  return token
}

module.exports = { registerStaff, login }
