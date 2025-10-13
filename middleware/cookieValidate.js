const {tokenVerification}=require('../authentication/tokenGenVer')
function validateCookie(cookiename){
    return (req,res,next)=>{
        const cookieValue= req.cookies[cookiename]

        if (!cookieValue) {
           return  next()
        }
        try {
            const userPayload=tokenVerification(cookieValue)
            req.user=userPayload
           
        } catch (error) {}
        return next()
    }
}

module.exports={validateCookie}