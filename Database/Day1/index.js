const express = require('express')
require('./db')
const app =express()
const port = 3000
app.get('/home',(req,res)=>{
    res.send("Hello from mongodb")
})
app.listen(port,()=>{
    console.log(`Example app listening at http://localhost:${port}`)
})