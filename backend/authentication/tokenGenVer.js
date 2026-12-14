import JWT from 'jsonwebtoken'
import 'dotenv/config'

const secretKey = process.env.secret_Key

function tokenGenerator(user){
    const payload={
        id: user._id,
        name: user.name,
        email: user.email,
        code: user.code,
    }
    const token =  JWT.sign(payload,secretKey)
    return token
}

function tokenVerification(token) {
    try {
        if (!token || typeof token !== 'string') return null
        const payload =  JWT.verify(token,secretKey)
        return payload
    } catch (err) {
        return null
    }
}


export {tokenGenerator,tokenVerification}