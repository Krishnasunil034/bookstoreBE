//importing mongoose
const mongoose=require('mongoose')

//creating a schema
const userSchema=mongoose.Schema({
    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
         type:String,
        required:true
    },
    proPic:{
        type:String,
      default:''
    },
    bio:{
        type:String,
        default:'Book store user'
    },
    userType:{
        type:String,
        default:'User'
    }
})

//model can only create after schema is created
const userModel= mongoose.model('users',userSchema)

//exporing userModel
module.exports=userModel