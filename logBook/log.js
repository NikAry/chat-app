const path = require('path')
const fs = require('fs')

function logBook(loggedUser) {
    fs.appendFile(path.resolve(__dirname,'./log.txt'),`${JSON.stringify(loggedUser)}-{${Date.now()}}\n`,(err)=>{
        if(err) return err
        })
    return loggedUser
}

module.exports = {logBook}