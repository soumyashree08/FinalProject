const mongoose=require("mongoose")
const empSchema=mongoose.Schema({
    username:{type:String},
    age:{type:Number},
    email:{type:String},
    password:{type:String},
    phoneNumber:{type:Number}
})

const Emp_Model=mongoose.model("emp",empSchema)

module.exports=Emp_Model