const {tokenVerification}=require('../authentication/tokenGenVer')
function validateCookie(cookiename){
    return (req,res,next)=>{
        const cookieValue= req.cookies[cookiename]

            if (!cookieValue) {
                return next()
            }

            const userPayload = tokenVerification(cookieValue)
            if (!userPayload) {
                // token missing/invalid — don't crash, just continue unauthenticated
                console.warn('validateCookie: invalid or malformed token for cookie', cookiename)
                return next()
            }

            req.user = userPayload
            return next()
    }
}

module.exports={validateCookie}