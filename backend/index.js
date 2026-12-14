import express from 'express'
import path from 'path'
import http from 'http'
import {Server} from 'socket.io'
import mongoose from 'mongoose'
import cookieParser from 'cookie-parser'
import {userRouter} from './routes/userRoutes.js'
import {validateCookie} from './middleware/cookieValidate.js'
import {tokenVerification} from './authentication/tokenGenVer.js'

const port=9000
const app = express()
const server = http.createServer(app)
const io  = new Server(server)

mongoose.connect("mongodb://127.0.0.1:27017/chatApp").then((e)=>{console.log('Mongo DB connected')})

app.use(cookieParser())
app.use(validateCookie('token'))
app.use(express.urlencoded({extended:false}))
app.use(express.static(path.resolve('./public')))
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));



app.use((req, res, next) => {
  const token = req.cookies?.token; // or however you store it
  if (token) {
    try {
      const client = tokenVerification(token)
      res.locals.clientName = client.name; // so it's available to all EJS
    } catch (err) {
      res.locals.clientName = null;
    }
  } else {
    res.locals.clientName = null;
  }
  next();
});


app.get("/",(req,res)=>{
    res.render('index')
})
app.use('/user',userRouter)


io.on('connection', (socket)=>{
    // console.log(socket)
    socket.on(("token"), (token)=>{
        // console.log("new chat",message
        const userInfo = tokenVerification(token)
        // console.log(userInfo)
        io.emit('userinfo',userInfo)
        io.emit('token',token)
    })
    socket.on(("user-message"),(message)=>{
        // console.log("new chat",message)
        const socketId=socket.id
        // io.emit('token',token)
        io.emit('socketId',socketId)
        io.emit('message',message)    
    })
    
})

server.listen(port,()=> console.log(`chat-app started at ${port}`))