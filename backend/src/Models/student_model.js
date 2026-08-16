const mongoose=require("mongoose")
const studentSchema=mongoose.Schema({
    s_Name:{
        type:String,
        required:[true,"Student name is required"]
    },
    age:{
        type:Number,
        required:[true,"Age name is required"] 
    },
    email:{
        type:String,
        required:[true,"Email name is required"] 
    },
    course:{
        type:String,
        required:[true,"Course name is required"] 
    },
    password:{
        type:String,
        required:[true,"Password name is required"] 
    },
    role:{
        type:String,
        required:[true,"Role name is required"] 
    }
})

const Student_Model=mongoose.model("Student",studentSchema)
module.exports=Student_Model