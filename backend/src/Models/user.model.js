
const mongoose = require("mongoose");
const Photo_model = require("./photos.model");

const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true,
        minlength: 3,
    },

    email: {
        type: String,
        required: true,
        unique: true,
    },

    password: {
        type: String,
        required: true,
    },

    age: {
        type: Number,
    },

    mobile: {
        type: String,
    },

    address: {
        city: {
            type: String,
        },
        pincode: {
            type: String,
        },
    },

    education: {
        degree: {
            type: String,
        },
        stream: {
            type: String,
        },
    },
        isVerified:{
        type:Boolean,
        default:false
    },

    role: {
        type: String,
        enum: ["user", "admin", "superadmin"],
        default: "user",
    },
    Photo_model:{
        type:String,
        default:"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"
    }

});

module.exports = mongoose.model("user", userSchema);