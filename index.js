require('dotenv').config()
const dns=require("node:dns")
dns.setServers(["8.8.8.8","8.8.4.4"])
const express=require('express')
require('./config/db')
const router=require('./Routes/route')

const userServer=express()
userServer.use(express.json())
userServer.use(router)

userServer.listen(3000,()=>{
    console.log("Server started running at port : 3000")
})  