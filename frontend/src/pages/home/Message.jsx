import React from 'react'
import styles from './homePage.module.css'
import {useSelector} from 'react-redux'
import { useRef } from 'react';
import { useEffect } from 'react';

function Message({messageDetails}) {

  const messageRef=useRef(null)



  const {userProfile,selectedUser} =useSelector(state =>state.userReducer);
//  console.log(messageDetails);


 
  useEffect(()=>{
    if(messageRef.current){
      messageRef.current.scrollIntoView({behavior:'smooth'})
    }

  },[])



  return (
    <div className={styles.user_message}>
      

      <div ref={messageRef}
       className={`chat ${userProfile?._id === messageDetails?.senderId ?"chat-end":"chat-start"} `}>
  <div className="chat-image avatar">
    <div className="w-10 rounded-full">
      <img
        alt="Tailwind CSS chat bubble component"
        src={userProfile?._id === messageDetails?.senderId ? userProfile?.avatar :selectedUser?.avatar}
      />
    </div>
  </div>
  <div className="chat-header">
    
    {/* <time className="text-xs opacity-50">{messageDetails?.updatedAt}</time> */}
    <time className="text-xs opacity-50">
  {new Date(messageDetails?.updatedAt).toLocaleDateString()}{" "}
  {new Date(messageDetails?.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
</time>

  </div>
  <div className="chat-bubble">{messageDetails?.message}</div>
  <div className="chat-footer opacity-50">Delivered</div>
</div>



    </div>
  )
}

export default Message
