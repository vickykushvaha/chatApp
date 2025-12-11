import dotenv from 'dotenv';
dotenv.config();
import { Server } from 'socket.io'; 
import express from 'express';
import http from 'http'  
const app=express(); 
 
const server= http.createServer(app);

console.log(process.env.CLIENT_URL);




const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
    transports: ["websocket", "polling"],  
  },
  allowEIO3: true
});


const userSocketMap={

}

io.on("connection",(socket)=>{
    // console.log(socket.id); 
    // console.log(socket.handshake.query.userId);
      const userId=socket.handshake.auth.userId;
            if(!userId) return;

      userSocketMap[userId]=socket.id;

           console.log(Object.keys(userSocketMap));

      io.emit('onlineUsers',Object.keys(userSocketMap))

      socket.on('disconnect',()=>{
        delete userSocketMap[userId];
        io.emit('onlineUsers',Object.keys(userSocketMap))
      })
    
    
})


const getSocketId=(userId)=>{
  return userSocketMap[userId]
}

export {io,app,server,getSocketId}