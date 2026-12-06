const mongoose= require('mongoose')
const connectionString=process.env.dbString

mongoose.connect(connectionString).then(res=>{
    console.log("Mongodb database connected successfully...")
}).catch(error=>{
    console.log("connetion failed : ",error)
})