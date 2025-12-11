import React, { useEffect } from 'react'
import styles from './homePage.module.css'

import {useDispatch, useSelector} from "react-redux"
import { setSelectedUser } from '../../redux/slice/user.slice'



function User({userDetails}) {
  const dispatch=useDispatch()
// socket.io
 const {onlineUsers} =useSelector(state => state.socketReducer);
 console.log('User.jsx online line user walaa',onlineUsers?.includes(userDetails?._id));
const isUserOnline=onlineUsers?.includes(userDetails?._id);
///////////////////////////////////////////////////





   
  const {selectedUser}=useSelector(state => state.userReducer);
  // console.log(selectedUser)


  const handleSelectedUser=()=>{
    dispatch(setSelectedUser(userDetails))


  }

 const isSelected = userDetails?._id === selectedUser?._id;


  return (
 
    <div onClick={handleSelectedUser} 
    className={styles.userContainer_main }  style={{ backgroundColor: isSelected ? "#5F6368" : "#1D232A" }}>
        <div className={`avatar ${isUserOnline && 'avatar-online'}`}>
  <div className="w-12 rounded-full">
    <img src={userDetails?.avatar} />
  </div>
</div>

   <div className={styles.userContainer_details}>
    <p>{userDetails?.fullName}</p>
    <p >{userDetails?.username}</p>

 </div>

      
    </div>
  
  )
}

export default User
