import express from "express";

const app=express();

let PORT=4000

app.get("/",(req,res)=>{
    return res.json({msg:"Hello from the server"})
})

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
})