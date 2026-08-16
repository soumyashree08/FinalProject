// class PublicController{
//     static demoController=async(req,res,next)=>{
//         try {
//             res.status(200).json({message:"Demo contoller"})
//         } catch (error) {
//             next(error)
//         }
//     }
//     static loginController=async(req,res)=>{
//         res.status(200).json({message:"Login Controller"})
//     } 
// }
// module.exports=PublicController

const User_model = require("../Models/user.model")
const bcrypt=require("bcrypt")
const jwt = require("jsonwebtoken")
const saltRound=Number(process.env.PASSWORD_SALT_ROUNDS)
const generateOTP = require("../utils/generateOTP")
const OTPModel = require("../Models/otp.model")
const sendEmail = require("../Config/mail")

class Public_Controller{
//!Register

     static register= async (req,res,next)=>{
        try {

            const userData=req.body
            if(!userData){

                return res.status(401).json({message:"Plaese provide details"})
            }
 
            // Check existing user
            const existingUser = await User_model.findOne({
                email: userData.email
            });

            if (existingUser) {
                return res.status(400).json({
                    message: "Email already registered"
                });
            }

            //hashed password
            const hashedPassword=await bcrypt.hash(userData.password,saltRound)

            //Generate OTP
            const otp=Math.floor( 100000 + Math.random() * 900000).toString()

            //Create user
            const newUser= new User_model({...userData,password:hashedPassword,isVerified:false})
            await newUser.save()

            //Store OTP
           console.log("Generated OTP:",otp);


// Delete old OTP if it exists
await OTPModel.findOneAndDelete({
    email: userData.email
});

// Save new OTP for 5 minutes
const savedOTP = await OTPModel.create({
    email: userData.email,
    otp: otp,
    expiresAt: new Date(Date.now() + 5 * 60 * 1000)
});

console.log("Saved OTP:", savedOTP);


console.log("Saved OTP:",savedOTP);

            //Send OTP email
            await sendEmail(
                userData.email,
                "Email Verification OTP",
                `Your OTP is ${otp}`,
                `
                <div style="font-family:Arial;padding:20px">
                <h2>Email Verification</h2>
                <p>Hello ${userData.username}</p>
                <p>Your OTP is:</p>

                <h1 style="color:#0F4C5C">
                    ${otp}
                </h1>
                <p>
                OTP expires in 5 minutes.
                </p>
                </div>
                `
            );

            res.status(200).json({message:"OTP sent successfully"})
        } catch(error){
    console.log(error);
    console.log(error.message);

    return res.status(500).json({
        message:error.message
    });
}
     }



        //! send otp
   static sendOtp = async(req,res,next)=>{
  

       const { email, password } = req.body;

    // console.log("EMAIL:", email);
    // console.log("PASSWORD:", password);
        if(!email){
            
            return res.status(400).json({
                success:false,
                message:"Email is required"
            });
        }
        const emailExist=await User_model.findOne({email:email});
        if(!emailExist){
            return res.status(404).json({
                success:false,
                message:"Email is not registered"
            });
        }
          //! Generate otp
        const otp=generateOTP()

     //! expiry time
         const expiresTime=Date.now()+1 *60 * 1000
         await OTPModel.findOneAndDelete({email})
        const newOTP=new OTPModel({email,otp,expiresAt:expiresTime})

        await newOTP.save()

    //! send the email

    await sendEmail(
    email,
    "OTP Verification",
    `Your OTP is ${otp}`,
    `
    <div style="font-family:Arial;padding:20px">
        <h2>OTP Verification</h2>
        <p>Your OTP is:</p>
        <h1 style="color:blue;">${otp}</h1>
        <p>This OTP will expire in 5 minutes.</p>
    </div>
    `
);
    return res.status(200).json({success:true,message:"opt send successfully"})

    }

        //!Verify OTP
        static verifyOTP = async(req,res,next)=>{
        try{
            const {
                email,
                otp
            } = req.body;
            const user = await User_model.findOne({

                email
            });
            if(!user){

                return res.status(404).json({

                    message:"User not found"

                });

            }
          

            const otpData = await OTPModel.findOne({

                email

            });
            // console.log("Database OTP:", otpData?.otp);
            // console.log("Received OTP:", otp);
            if(!otpData){

                return res.status(400).json({

                    message:"OTP expired"

                });

            }
            if(otpData.otp !== String(otp)){
                return res.status(400).json({

                    message:"Invalid OTP"

                });

            }
            // Verify User
            user.isVerified = true;
            await user.save();
            
            // Delete OTP after success

            await OTPModel.deleteOne({

                email

            });
            res.status(200).json({

                message:"Registration Successfully"

            });

        }
        catch(error){
            next(error);
        }


    }
     static varifyToken=(req,res)=>{
    try {
      res.status(200).json({message:"token is valid",result:true})
    } catch (error) {
      next(error)
    }
  }

    // ! login controller
    static login = async (req, res, next) => {
    try {
        //  console.log("Login Body:", req.body);
        const { email, password } = req.body;

        if (!email || !password) {
            
            return res.status(400).json({
                message: "Email and Password are required"
            });
        }

        const user = await User_model.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "Email is not registered"
            });
        }

        // Check whether email is verified
        if (!user.isVerified) {
           
            return res.status(400).json({
                message: "Please verify your email first"
            });
        }

        const result = await bcrypt.compare(password, user.password);

        if (!result) {
            
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT Token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn: "7d"
            }
        );

        // ! cookie
        res.cookie("token",token,{
        httpOnly:true,
        secure:false,
        sameSite:"lax",
        maxAge:5 * 60 * 1000
      })



        res.status(200).json({
            message: "Login Successfully",
            token
        });

    } catch (error) {
        next(error);
    }
    
}

    

  //! Resend OTP
static resendOTP = async (req, res, next) => {
  try {

    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // Check if email is registered
    const emailExist = await User_model.findOne({ email });

    if (!emailExist) {
      return res.status(404).json({
        success: false,
        message: "Email is not registered",
      });
    }

    // Generate new OTP
    const otp = generateOTP();

    // OTP expiry (5 minutes)
    const expiresTime = Date.now() + 5 * 60 * 1000;

    // Delete old OTP
    await OTPModel.findOneAndDelete({ email });

    // Save new OTP
    const newOTP = new OTPModel({
      email,
      otp,
      expiresAt: expiresTime,
    });

    await newOTP.save();

    // Send Email
    await sendEmail(
      email,
      "OTP Verification",
      `Your new OTP is ${otp}`,
      `
      <div style="font-family:Arial;padding:20px">
          <h2>OTP Verification</h2>
          <p>Your new OTP is:</p>
          <h1 style="color:blue;">${otp}</h1>
          <p>This OTP will expire in 1 minute.</p>
      </div>
      `
    );

    return res.status(200).json({
      success: true,
      message: "OTP resent successfully",
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
  

}



module.exports=Public_Controller

