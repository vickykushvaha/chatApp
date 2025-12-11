import React, { useEffect, useState } from 'react'
import styles from './homePage.module.css'
import User from './User'
// import { IoMdSearch } from "react-icons/io";

//  use of react redux
import {useDispatch, useSelector} from 'react-redux'
import {allUserThunk, logoutUserThunk} from '../../redux/slice/user.thunk';
import UserProfile from './UserProfile';




// import { useNavigate } from 'react-router-dom'


function UserSideBar() {

const dispatch=useDispatch();

// call here all userThunk()
useEffect(()=>{
 (async()=>{
  dispatch(allUserThunk())
 })()
},[])



const {otherUsers}=useSelector(state => state.userReducer);
const {userProfile}=useSelector(state =>state.userReducer);
// console.log("user profile is here",userProfile);

// ///////////////////////////////////////////////////////////////
const [serchValue,setSearchValue]=useState('')
const [users,setUsers]=useState([])

useEffect(()=>{
   if(!serchValue){
   setUsers(otherUsers)
   }else{
    setUsers(otherUsers.filter((user) =>{
      return( 
        user.username.toLowerCase().includes(serchValue.toLowerCase()) ||
      user.fullName.toLowerCase().includes(serchValue.toLocaleLowerCase())
    )

    }))
   }
},[serchValue])
// ///////////////////////////////////////////////////////////////


const handleLogout=async ()=>{
 const response =await dispatch(logoutUserThunk())

}

  return (
    <div className={styles.home_sideBar} >
       <h1>GupSup</h1>

       <div className={styles.home_sideBar_searchBar}>
       <input 
       onChange={(e)=>setSearchValue(e.target.value)} 
       
       type="text" placeholder="search your fav"
        className="input input-ghost" />
        </div>


{/* vvi      */}
   <div className={styles.home_sideBar_allUser} >
       {users?.map(userDetails =>{
       {/* {otherUsers?.map(userDetails =>{ */}
        // console.log(userDetails);
        
        return(
          <User key={userDetails?._id} userDetails={userDetails} />
        )
       }
        
       )}
    
  </div>

       <div className={styles.home_sideBar_footer}>
         <UserProfile key={userProfile?._id}  userProfile={userProfile}/>
         {/* {
          userProfile?.map(userProfiles =>{
            return ( <p>{userProfiles?.fullName}</p> )
          })
         } */}
         {/* <p>{userProfile?.fullName}</p> */}
        
        <button className="btn btn-active btn-primary px-6" onClick={handleLogout}>logout</button>
       </div>
    </div>
  )
}

export default UserSideBar

