const express=require("express")
// const PublicController = require("../Controllers/public.controller")
const Public_Controller = require("../Controllers/public.controller")
const upload = require("../middleware/multerMiddleware")
const cloudinaryUpload = require("../middleware/fileUpload")



const public_Routes=express.Router()

// public_Routes.get("/demo",publicController.demoController)
// public_Routes.get("/login",publicController.loginController)

//! register
public_Routes.post("/register",Public_Controller.register)

//!login
public_Routes.post("/login",Public_Controller.login)

//!verify otp
public_Routes.post("/verify-otp",Public_Controller.verifyOTP)

//!resend otp
public_Routes.post("/resend-otp",Public_Controller.resendOTP)


//!verify token
public_Routes.get("/verify-token",Public_Controller.varifyToken)

//!upload profile
// public_Routes.post("/upload-profile",upload.single("profilepic"),async(req,res)=>{
//     const file=req.file
//     res.status(200).json({message:"You uploaded file"})
// })
public_Routes.post("/upload",cloudinaryUpload.single("profilepic"),async(req,res)=>{
    const file=req.file
    res.status(200).json({message:"You uploaded file",file:file})
})

module.exports=public_Routes




