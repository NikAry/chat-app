const JWT = require('jsonwebtoken')

const secretKey = 'chatApp0924'

async function tokenGenerator(user){
    const payload={
        id: user._id,
        name: user.name,
        email: user.email,
        password: user.password,
        code: user.code,
    }
    const token = JWT.sign(payload,secretKey)
    return token
}

async function tokenVerification(token) {
    const payload = JWT.verify(token,secretKey)
    return payload
}


module.exports = {tokenGenerator,tokenVerification}