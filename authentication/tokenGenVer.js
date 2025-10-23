const JWT = require('jsonwebtoken')

const secretKey = 'chatApp0924'

function tokenGenerator(user){
    const payload={
        id: user._id,
        name: user.name,
        email: user.email,
        password: user.password,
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


module.exports = {tokenGenerator,tokenVerification}