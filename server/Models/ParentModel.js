const mongoose = require("mongoose");


const parentSchema = new mongoose.Schema({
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
    children:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref:'Student'
        }
    ]
})


const parentModel = new mongoose.model("Parent", parentSchema);


module.exports = parentModel;
