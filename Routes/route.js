const express=require('express')
const userController=require('../Controllers/userController')
const router= new express.Router()

//register 
router.post("/register",userController.userRegistrationController)

//get all users
router.get("/all-users",userController.getAllUserController)

//get single-user
router.get("/user/:id",userController.getSingleuserController)

//delete user
router.delete('/delete/:id',userController.deleteuserController)

//update-user
router.put('/update/:id',userController.updateUserController)


module.exports=router
