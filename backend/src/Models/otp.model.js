const mongoose = require("mongoose");


const otpSchema = new mongoose.Schema({

    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        lowercase:true,
        trim:true
    },

    otp:{
        type:String,
        required:[true,"OTP is required"]
    },

    expiresAt:{
        type:Date,
        required:true,
        expires:0
    },

    createdAt:{
        type:Date,
        default:Date.now
    }

},
{
    timestamps:true
});


const OTPModel = mongoose.model("OTP", otpSchema);

module.exports = OTPModel;