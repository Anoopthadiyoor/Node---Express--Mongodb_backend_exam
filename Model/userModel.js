const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
    userName:{
         type:String,
         required :true
    },
    email:{
        type:String,
        required:true
    },
    job:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }

})

const exmUsers=mongoose.model("exmUsers",userSchema)
module.exports=exmUsers