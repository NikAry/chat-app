const {Router} = require('express')
const {user} = require('../models/userSchema')
const userRouter= Router()

userRouter.get('/signup',(req,res)=>{
    return res.render('signup')
})

userRouter.post('/signup',async (req,res)=>{
    const {name,email,password,code} = req.body
    await user.create({name,email,password,code})
    return res.redirect('/')
})

userRouter.get('/signin',(req,res)=>{
    return res.render('login')
})

userRouter.post('/signin',async (req,res)=>{
    const {email,password} = req.body
    const token = await user.userFind(email,password) 
    return res.cookie('token',token).render('index')
})
module.exports={userRouter}