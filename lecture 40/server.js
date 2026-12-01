const express=require("express")
const http=require("http")
const app=express()
const WebSocket=require("socket.io")
const port=3000

const server=http.createServer(app)

const io=new WebSocket.Server(server,{
    cors:{
        origin:"*",
        methods:["GET", "POST"]
    }
})

io.on("connection",(socket)=>{
    console.log("User connected:",socket.id)

    socket.on("message",(msg)=>{
        // socket.emit("message",msg) ///will send ti the same user
        io.emit("message",msg) ///will send ti the all user
        // socket.broadcast.emit("message",msg) ///will send ti all user except sender
        // io.to("FPlST7cH-rTpI7JWAAAA").emit("message",msg) //send to particular usr

    })

    socket.on("disconnect",()=>{
        console.log("user disconnect",socket.id)
    })
})

server.listen(port, ()=>{
    console.log("server connected")
})