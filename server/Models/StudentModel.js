const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    FullName:{
        type:String
    },
    Email:{
        type:String
    },
    Password:{
        type:String
    },
    Phone:{
        type:Number
    },
    RollNo:{
        type:String
    },
    Age:{
        type:Number
    },
    Gender:{
        type:String,
        enum:["Male", "Female"]
    },
    Parent:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Parent'
    }

});


const studentModel = new mongoose.model("Student", studentSchema);


module.exports = studentModel;