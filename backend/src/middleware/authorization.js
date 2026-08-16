const authorization=(role)=>{
    return (req,res,next)=>{
       if(req.role!==role){
        return res.status(403).json({message:"Access Denied"})
       }
       next()
    }   
}
module.exports=authorization