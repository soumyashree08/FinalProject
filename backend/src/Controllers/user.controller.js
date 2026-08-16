const User_model = require("../Models/user.model")
const bcrypt = require("bcrypt");

class User_Controller{
    static myProfile= async(req,res,next)=>{
       try {
        const id=req.id
        const currentUser=await User_model.findOne({_id:id},{password:0,__v:0})
         if(!currentUser){
            return res.status(404).json({message:"User not found"})
         }
         res.status(200).json({user:currentUser})
       } catch (error) {
        next(error)
       }
    }

    //!Update Profile
 static updateProfile = async (req, res, next) => {
    try {
        const userId = req.id;

        const {
            username,
            email,
            mobile,
            city,
            Photo_model
        } = req.body;

        const updateData = {};

        if (username !== undefined) {
            updateData.username = username;
        }

        if (email !== undefined) {
            updateData.email = email;
        }

        if (mobile !== undefined) {
            updateData.mobile = mobile;
        }

        if (city !== undefined) {
            updateData["address.city"] = city;
        }

        if (Photo_model !== undefined) {
            updateData.Photo_model = Photo_model;
        }

        const updatedUser = await User_model.findByIdAndUpdate(
            userId,
            updateData,
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile Updated Successfully",
            user: updatedUser
        });

    } catch (error) {
        next(error);
    }
};

    //! Change Password
        static changePassword = async (req, res, next) => {
  try {
    const id = req.id;

    const { currentPassword, newPassword } = req.body;

    // Check fields
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: "Current password and new password are required",
      });
    }

    // Find logged-in user
    const user = await User_model.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Check current password
    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Current password is incorrect",
      });
    }

    // Check if new password is same as old password
    const samePassword = await bcrypt.compare(
      newPassword,
      user.password
    );

    if (samePassword) {
      return res.status(400).json({
        message: "New password must be different from current password",
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    // Update password
    user.password = hashedPassword;

    await user.save();

    return res.status(200).json({
      message: "Password changed successfully",
    });

  } catch (error) {
    console.error("Change password error:", error);

    return res.status(500).json({
      message: "Failed to change password",
    });
  }
};

//! Delete Profile
static deleteProfile = async (req, res, next) => {
    try {

        const userId = req.id; 

        const deletedUser = await User_model.findByIdAndDelete(userId);

        if(!deletedUser){
            return res.status(404).json({
                message:"User not found"
            });
        }

        res.status(200).json({
            success:true,
            message:"Profile Deleted Successfully"
        });

    } catch(error){
        next(error);
    }
}

//! Logout
static logout = async (req, res, next) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {
        next(error);
    }
};
}
module.exports=User_Controller

