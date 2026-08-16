const jwt=require("jsonwebtoken")

const authentication=(req,res,next)=>{

    //! Task
    // const token=req.headers.authorization?.split(" ")[1]

    // jwt.verify(token,"hgfhdsbfhksfjesh8fr",(err,decode)=>{

    //     if(!token){
            
    //         return res.status(400).json({message:"Please provide the token"})
    //     }
        
    //     if (err) {
    //         return res.status(401).json({message:"Authentication required"})
    //     }
    //     req.studentId=decode.studentId
    //     req.role=decode.role

    //     next()
    // })

    //!user Routes

    const token=req.headers.authorization?.split(" ")[1]
      if(!token){
           return res.status(400).json({message:"Please give the token"})
        }
    jwt.verify(token,process.env.JWT_SECRET_KEY,(err,decode)=>{
        if(err){
           return res.status(401).json({message:"Invalid token"})
        }
        
        req.id=decode.id
        req.role=decode.role

        next()
    })
  
}

module.exports=authentication;