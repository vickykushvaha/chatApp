// src/redux/socket/socket.actions.js
import { socket } from "../../socketClient/socket";
import { setNewMessages } from "../message/message.slice";

import {
  socketConnected,
  socketDisconnected,
  setOnlineUsers

} from "./socket.slice";

export const initializeSocket = (userId) => (dispatch) => {
  if (socket.connected) return; // prevent double connect

  socket.auth = { userId };

  socket.connect();

  socket.on('onlineUsers',(onlineUsers)=>{
    console.log('all online users are here',onlineUsers);

    dispatch(setOnlineUsers(onlineUsers));
    console.log('state wala online users ',onlineUsers);
  })

  socket.on('newMessage',(newMessage)=>{
   dispatch(setNewMessages(newMessage))
    
  })






  socket.on("connect", () => {
    console.log("🔥 Socket Connected:", socket.id);
    dispatch(socketConnected(socket.id));
  });

  socket.on("disconnect", () => {
    console.log("⚠️ Socket Disconnected");
    dispatch(socketDisconnected());
  });

  socket.on("connect_error", (err) => {
    console.log("❌ Socket Error:", err.message);
  });


    return ()=>{
    socket.close()
  }
};
