import {app,server} from './socket/socket.js'

import dotenv from 'dotenv'
dotenv.config()
import cookieParser from 'cookie-parser';
import userRouter from './routes/user.routes.js'
import messageRouter from './routes/message.routes.js'
import mongoose from 'mongoose';

import cors from 'cors'

import express from 'express';

// const app=express();

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(cookieParser());

// use process .env
const port=process.env.PORT ||9090;
const connectToDB=process.env.connect_DB

 
// route ka use 
app.use('/api/v1/user',userRouter);
app.use('/api/v1/message',messageRouter)


const start=async()=>{
    // momgo connect here
       await mongoose.connect(connectToDB);
       console.log('connect to mongoDb');
       
     

    // app.listen here
 server.listen(port,()=>{
    console.log(`vicky lisen on port : ${port}`);
    
})
}
start();