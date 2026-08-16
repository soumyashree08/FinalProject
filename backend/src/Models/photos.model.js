const mongoose=require("mongoose")

const photoSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    photo_url:{
        type:String,
        required:true
    }
})
const Photo_model=mongoose.model("Photo",photoSchema)
module.exports=Photo_model