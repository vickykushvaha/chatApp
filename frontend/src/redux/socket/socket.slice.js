// src/redux/socket/socket.slice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isConnected: false,
  socketId: null,
  onlineUsers:[]
};

const socketSlice = createSlice({
  name: "socket",
  initialState,
  reducers: {
    socketConnected: (state, action) => {
      state.isConnected = true;
      state.socketId = action.payload; // socket.id
      // state.onlineUsers=onlineUsers;
     
      
     
    },
    socketDisconnected: (state) => {
      state.isConnected = false;
      state.socketId = null;
    },

    setOnlineUsers:(state,action)=>{
        console.log("Online users from server:", action.payload);
      state.onlineUsers=action.payload;
    }
  
  },
});

export const { socketConnected, socketDisconnected,setOnlineUsers } = socketSlice.actions;
export default socketSlice.reducer;
