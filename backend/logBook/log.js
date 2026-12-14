import path from 'path'
import fs from 'fs'
import {fileURLToPath} from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function logBook(loggedUser) {
    fs.appendFile(path.resolve(__dirname,'./log.txt'),`${JSON.stringify(loggedUser)}-{${Date.now()}}\n`,(err)=>{
        if(err) return err
        })
    return loggedUser
}

export {logBook}