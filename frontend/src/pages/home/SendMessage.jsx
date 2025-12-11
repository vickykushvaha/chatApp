import React, { useState } from 'react'
import styles from './homePage.module.css'
import { IoSendOutline } from "react-icons/io5";

import {useDispatch, useSelector} from 'react-redux'
import { sendMessageThunk } from '../../redux/message/message.thunk';

function SendMessage() {
  const dispatch=useDispatch()
const [message,setMessage]=useState('');

const {selectedUser}=useSelector(state=> state.userReducer)
console.log(selectedUser?._id);

const sendMessagesInput=(e)=>{
  setMessage(e.target.value);

}

const handleSubmit=()=>{
  console.log(message);
  dispatch(sendMessageThunk({
    receiverId:selectedUser?._id,
    message
  }))

  setMessage('')

}

  return (
     <div className={styles.home_essageContainer_input_send_message}>
            <input type="text" placeholder="hello buddy!!"
             className="input input-primary" 
                value={message}
               onChange={sendMessagesInput}
            />
            <button className="btn btn-primary"
            onClick={handleSubmit}
            ><IoSendOutline/></button>
         </div>
  )
}

export default SendMessage
