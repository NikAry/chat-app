const express = require('express')
const path =  require("path")
const http = require("http")
const {Server} = require('socket.io')
const port=9000
const mongoose= require ('mongoose')
// const JWT = require('jsonwebtoken')
const app = express()
const cookieParser = require('cookie-parser')
const server = http.createServer(app)
const io  = new Server(server)
const {userRouter} = require('./routes/userRoutes')
const {validateCookie} = require('./middleware/cookieValidate')
const {tokenVerification} = require('./authentication/tokenGenVer')
mongoose.connect("mongodb://127.0.0.1:27017/chatApp").then((e)=>{console.log('Mongo DB connected')})

app.use(cookieParser())
app.use(validateCookie('token'))
app.use(express.urlencoded({extended:false}))
app.use(express.static(path.resolve('./public')))
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const jwt = require("jsonwebtoken");

app.use((req, res, next) => {
  const token = req.cookies?.token; // or however you store it
  if (token) {
    try {
      const client = jwt.verify(token, 'chatApp0924');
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
        socketId=socket.id
        // io.emit('token',token)
        io.emit('socketId',socketId)
        io.emit('message',message)    
    })
    
})

server.listen(port,()=> console.log(`chat-app started at ${port}`))