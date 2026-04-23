const express =require("express")
const app =express()
require("dotenv").config()

const authRoutes =require("./routes/authRoutes")

app.use(express.json())
app.use("/api", authRoutes)

app.listen(process.env.PORT,()=>{
    console.log(`Server running on port ${process.env.PORT}`);

    
})