const multer=require("multer");
const path=require("path")

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads/")
    },
    filename:(req,file,cb)=>{
        const uniqueName=Date.now()+"_"+(Math.random()*1e9)
        const extension=path.extname(file.originalname)
        cb(null,uniqueName+extension)
    }
  })
const upload=multer({
    storage:storage

  
})

module.exports=upload