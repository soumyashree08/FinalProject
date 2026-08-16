const { default: mongoose } = require('mongoose')
const mangoose=require('mongoose')

const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Database Connected")
        // return true
    } catch (error) {
        console.log("Failed to connect")
        console.log(error)
        // return false
        
    }
}

module.exports=connectDB