import Conversation from '../models/conversation.models.js'
import Message from '../models/message.models.js'


import {io,getSocketId} from '../socket/socket.js'

export const sendMessage=async(req ,res)=>{

    try{

        const senderId=req.user._id;
        const receiverId=req.params.receiverId;
        const message=req.body.message;
// console.log("hello sir",senderId,receiverId,message);

        if(!senderId || !receiverId || !message){
            return res.status(400).json({message:"all fields are required"})
        }
       

       let conversation=await Conversation.findOne({
        participant:{$all:[senderId,receiverId]}
       });

       if(!conversation){
        conversation=await Conversation.create({
            participant:[senderId,receiverId]
        })
       }


       const newMessage=await Message.create({
        senderId,
        receiverId,
        message
       })

       if(newMessage){
        conversation.messages.push(newMessage._id)
        await conversation.save()
       }



    //    ////////////////////////////
          //socket.io
          const socketId=getSocketId(receiverId)
        io.to(socketId).emit('newMessage',newMessage)
        // ab ese redux/socket/action  me receive kar rahe honge


        
        return res.status(200).json({message:"message sucessfull",responseData:newMessage})
 



    }catch(error){
        return res.status(500).json({message:error.message})
    }
}





export const getAllMessages=async(req,res)=>{
   try{
    const myId=req.user._id;
    const otherParticipandId=req.params.otherParticipandId;


     
    if(!myId || !otherParticipandId){
        return res.status(400).json({message:"all fields are required"})
    };
   

   
    

    let conversation= await Conversation.findOne({
       participant:{$all:[myId , otherParticipandId]},

    }).populate("messages")


    return res.status(200).json({message:'all messages find',responseData:conversation})

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}







