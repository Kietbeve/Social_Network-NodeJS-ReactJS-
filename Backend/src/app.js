//khai bao goi
const express=require('express')
//khai bao MW
const RequestLogger=require("./Middlewares/RequestLoggerMW")
//tao app
const app=express()
//cay dat cho app
//dang ki MW
app.use(RequestLogger)
//route api
const api=require("./Routes/api")
app.use("/",api)
//chay server
const PORT=3100
app.listen(PORT,()=>{
    console.log(`Server run at: http://localhost:${PORT}`)
})
