import React, { useEffect } from 'react'
import styles from './homePage.module.css'
import Message from './Message';
import User from './User';
import { useSelector } from 'react-redux';

import {getMessageThunk} from '../../redux/message/message.thunk'
import {useDispatch} from 'react-redux'
import SendMessage from './SendMessage';


function MessageContainer() {
///////////////////// Mobile views  /////// 




  // message foundd from messageReducer
  const {messages}=useSelector(state => state.messageReducer);
 
  
  const dispatch=useDispatch();
  // yaha par selected user ko dikhana hai hai upar me 
  const {selectedUser}=useSelector(state =>state.userReducer)


  useEffect(()=>{
  if(selectedUser?._id){
      dispatch(getMessageThunk({receiverId:selectedUser?._id}))
  }
  },[selectedUser])

  return (
 <>

 {!selectedUser ? 
 (<div className={styles.home_essageContainer}>

  

 <div className={styles.home_essageContainer_single_user}>
          
     </div>
      <div className={styles.home_essageContainer_message_box}
       style={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
          <h1 style={{fontSize:'50px',fontWeight:'bolder'}}>🤗 Welcome to GUPSUP APP !!</h1>
          <p>please select the user for start Chat!!!</p>
     
     </div>
 </div>

 ):(


  


  <div  className={styles.home_essageContainer}>
    


     <div className={styles.home_essageContainer_single_user}>
           <User userDetails={selectedUser}/>
     </div>
     
     <div className={styles.home_essageContainer_message_box}>
      {messages?.map(messageDetails =>{
        return(
              <Message  key={messageDetails?._id} messageDetails={messageDetails}/>
        )
      })}
     
       
     </div>

     <SendMessage/>


    </div>

 )}
 
  
 
 </>
  )
}

export default MessageContainer
