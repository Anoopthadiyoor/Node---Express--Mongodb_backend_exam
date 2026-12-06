const exmUsers=require('../Model/userModel')

//user registration controller

exports.userRegistrationController=async(req,res)=>{
    const{userName,email,job,password}=req.body

    try{
         const existingUser= await exmUsers.findOne({email})
          if(existingUser){
            res.status(400).json("User already exists !!!!")
          }
          else{
            const newUser=await exmUsers.create({
                userName,email,job,password
            })
            res.status(201).json(newUser)
          }

    }catch(error){  
        res.status(400).json("error")

    }
}

//get all user controller

exports.getAllUserController=async(req,res)=>{
    const allusers= await exmUsers.find()
    return res.status(200).json(allusers)
}

//get single user
exports.getSingleuserController= async(req,res)=>{
    const {id}=req.params
    try{
        const user= await exmUsers.findById(id)
        if(!user){
            res.status(404).json("user not found")
        }
        else{
            res.status(200).json(user)
        }
    }catch(error){
            res.status(400).json("error")
        }

}

// delete user
exports.deleteuserController=async(req,res)=>{
    const {id}=req.params
    try{
        const user= await exmUsers.findByIdAndDelete(id)
        if(!user){
            res.status(404).json("uer not found ")
        }
        else{
            res.status(200).json(" user deleted ..")
        }
    }catch(error){
            res.status(400).json("error")
        }
    }


// update user

exports.updateUserController=async(req,res)=>{
    const {id}=req.params
    const{userName,email,job,password}=req.body
    try{
        const updateUser= await exmUsers.findByIdAndUpdate({_id:id},{userName,email,job,password},{new:true})
        return res.status(200).json("user details updated")
    }
    catch(error){
        res.status(400).json("error")
    }
}