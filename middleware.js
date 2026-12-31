// ->skipMiddlewareFunction(validate the request, modify the request) ->server -> response

//middleware is a nothing but a function
 const express=require("express")
 const app=express()
 function logger(req,res,next){
// app.use((req,res,next)=>{
    console.log("Middleware hit")
    next()

}

// app.use(logger) //ye khud ek middleware hain isliye call nahi kiya hain ,factory function return middleware hain
app.use(express.json()) //return middleware


app.get("/",(req,res)=>{
    res.send("hi")
 })

  app.get("/hi1",(req,res)=>{
    res.send("hi1")
 })

  app.get("/hi2",(req,res)=>{
    res.send("hi2")
 })
  app.get("/hi3",(req,res)=>{
    res.send("hi3")
 })


 app.listen(4011)