// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slice/user.slice";
import messageReducer from "./message/message.slice";
import socketReducer from './socket/socket.slice'


export const store = configureStore({
  reducer: {
    userReducer,
    messageReducer,
    socketReducer,

 
  },
  middleware:(getDefaultMiddleware)=>getDefaultMiddleware({
    serializableCheck:{
      ignoredPaths:["socketReducer.socket"]
    }
  })

});

