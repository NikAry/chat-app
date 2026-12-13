const mongoose = require('mongoose')
const {tokenGenerator,tokenVerification} = require('../authentication/tokenGenVer')
const userSchema= new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type: String,
        required: true
    },
    code:{
        type:String,
        required: true
    }
},{timestamps:true})

userSchema.static('userFind',async function (email,password){
    const client=await this.findOne({email})
    if(!client) throw new Error('No id with this email')
   else { const token= tokenGenerator(client)
         return {token,client}
    }
   
})
userSchema.static('codeFinder',async function(code){
    const friend = await this.findOne({code})
    if(!friend) throw new Error('No friend with this code')
    else return friend

})
const user= mongoose.model('user',userSchema)

module.exports={user}