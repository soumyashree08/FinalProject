const express=require("express")

const authentication = require("../middleware/authentication")
const User_Controller = require("../Controllers/user.controller")
const authorization = require("../middleware/authorization")
const UserRoutes=express.Router()


UserRoutes.get("/myProfile",authentication,User_Controller.myProfile)
UserRoutes.put("/update",authentication,User_Controller.updateProfile)
UserRoutes.put("/change-password",authentication,User_Controller.changePassword);
UserRoutes.delete("/delete",authentication,User_Controller.deleteProfile)
UserRoutes.post("/logout",User_Controller.logout)


module.exports=UserRoutes