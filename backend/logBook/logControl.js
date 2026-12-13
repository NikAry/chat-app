const {tokenVerification} = require('../authentication/tokenGenVer')

let loggedCilent = []

function onlineEmails(email){
    if (loggedCilent.includes(email)){
        console.log(loggedCilent)

        return false
    } else {
        loggedCilent.push(email)
        console.log(loggedCilent)
        return true  
    }
}

 function offlineEmail(token) {
    const payload =   tokenVerification(token)
    // console.log(payload)
    loggedCilent = loggedCilent.filter(emails=> emails!=payload['email'])
    console.log(loggedCilent)
    return true
}

module.exports = {onlineEmails,offlineEmail}