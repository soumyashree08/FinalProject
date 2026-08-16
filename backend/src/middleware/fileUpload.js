const {CloudinaryStorage}= require("multer-storage-cloudinary");
const cloudinary=require("../Config/cloudinary")
const multer=require("multer")

const storage=new CloudinaryStorage({
    cloudinary:cloudinary,
    params:{
        folder:"profile_images",
        allowedFormats:["jpg","png","jpeg"]
    }
})

const cloudinaryUpload=multer({storage:storage})
module.exports=cloudinaryUpload 
