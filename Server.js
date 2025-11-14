const express = require('express');

const app =  express();

app.get("/", (req,res)=>{
    res.send("Welcome to the world of web technologies !!")
})

const PORT = 3000;

app.listen(PORT, ()=>{
    console.log(`Server listening  at port ${PORT}`)
})