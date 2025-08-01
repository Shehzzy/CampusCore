const mongoose = require('mongoose');

mongoose.connect(process.env.DB_URI).then(() => {
    console.log("Db connected");
})
.catch((error) => {
    console.log(`An error occured while connecting db, ${error}`);
})