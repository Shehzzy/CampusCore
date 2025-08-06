const mongoose = require('mongoose');
const adminCreate = require("./admin");

mongoose.connect(process.env.DB_URI).then(() => {
    adminCreate();
    console.log("Db connected");
})
.catch((error) => {
    console.log(`An error occured while connecting db, ${error}`);
})