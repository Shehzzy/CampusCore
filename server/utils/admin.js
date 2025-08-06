const mongoose = require('mongoose')
const staffModel = require('../Models/StaffModel')

const adminCreate = async () => {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@gmail.com'
  const adminPassw = process.env.ADMIN_PASS || 'admin1234'

  const findAdmin = await staffModel.findOne({ Email: adminEmail });


  if (!findAdmin) {
    const adminCreation = await staffModel.create({
      FullName: 'Super User',
      Email: adminEmail,
      Password: adminPassw,
      Phone: 987,
      Gender: 'Female',
      Role: 'Super user',
      typeOfUser: 'admin',
      status: 'active'
      
    });

    console.log('First ever admin created!!!!');
  } else {
    console.log('Admin already exists. ');
  }

}

module.exports = adminCreate
