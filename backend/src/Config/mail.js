const nodemailer=require("nodemailer")

const transporter=nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:process.env.EMAIL,
        pass:process.env.EMAIL_PASS
    },
    tls:{
        rejectUnauthorized:false
    }
})

const sendEmail=async(to,subject,text,html)=>{
    try {
        const result=await transporter.sendMail({
            from:process.env.EMAIL,
            to:to,
            subject:subject,
            text:text,
            html:html
        })
        // console.log("Email send successfuly")
        // console.log("MessageId is "+result.messageId)
    } catch (error) {
        console.log("Email sending failed:",error)
    }
}
module.exports=sendEmail