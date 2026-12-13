const {Router} = require('express')
const {user} = require('../models/userSchema')
const {logBook} = require('../logBook/log')


const {onlineEmails,offlineEmail} = require('../logBook/logControl')
const userRouter= Router()


userRouter.get('/signup',(req,res)=>{
    return res.render('signup')
})

userRouter.post('/signup',async (req,res)=>{
    const {name,email,password,code} = req.body
    const client=await user.findOne({email})
    if(!client){
        await user.create({name,email,password,code})
        return res.redirect('/')
    }
    else{return {error:'User already exists'}}
   
})

userRouter.get('/signin',(req,res)=>{
    return res.render('login')
})

userRouter.post('/signin',async (req,res)=>{
    const {email,password} = req.body
    const {token,client} = await user.userFind(email,password) 
    const userSignin = onlineEmails(email)
    const newUser = logBook(client)
    // console.log(`new user :\n${newUser}`)
    if (!userSignin) {
        return res.render('login',{warning:'email already loggedin'})
    } else {
        return res.cookie('token',token).render('index',{clientName:client['name']})
    }    
})

userRouter.get('/logout',(req,res)=>{
    const token1 = req.cookies?.token
    // console.log('token:',token1)
    const logout = offlineEmail(token1)
    if (logout) {
        return res.clearCookie('token').redirect('/')
    } else {
        return {error:'unable to logout'}
    }
})

userRouter.post('/code',async(req,res)=>{
    const {code} = req.body
    const friend = await user.codeFinder(code)
    // res.locals.friend = client.name
    // console.log(friend)
     return res.render('index',{friend:friend})
})
module.exports={userRouter}