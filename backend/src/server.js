require("dotenv").config()
const cors=require("cors")
const express=require("express")
const connectDB=require('./Config/db')
const Student_Model=require('./Models/student_model')
const bcrypt = require("bcrypt")
const { decode } = require("jsonwebtoken")
const jwt=require("jsonwebtoken")
const authentication = require("./middleware/authentication")
const authorization = require("./middleware/authorization")
// const public_Routes = require("./routes/public.route")

const errorHandlers = require("./middleware/errorHandlers")
const public_Routes = require("./routes/public.route")
const UserRoutes = require("./routes/user.routes")

const app=express()
// const PORT = 8088

app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

connectDB()


const port=process.env.PORT || 3000


//!Connect frontend

app.get("/health",(req,res)=>{
    res.status(200).json({message:"Server is fine"})
})

//!conncet frontend and backend
app.use("/public",public_Routes)
app.use("/user",UserRoutes)




app.use(errorHandlers)

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);

})



