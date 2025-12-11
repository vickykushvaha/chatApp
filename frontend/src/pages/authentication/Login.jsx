import React, { useEffect, useState } from 'react'
import styles from '../authentication/auth.module.css'
import { FaRegUser } from "react-icons/fa";
import { MdOutlinePassword } from "react-icons/md";
import { MdMarkEmailUnread } from "react-icons/md";
import {Link, useNavigate} from 'react-router-dom'

import {useDispatch, useSelector} from 'react-redux'
// use os toast
// import {toast} from 'react-hot-toast'
import { loginUserThunk } from '../../redux/slice/user.thunk';



function Login() {

   const navigate=useNavigate();
   const dispatch =useDispatch();
const {isAuthenticate}=useSelector(state=> state.userReducer);

  useEffect(()=>{
    if( isAuthenticate){
      navigate('/')
    }

  },[isAuthenticate])

 

const [loginData,setLoginData]=useState({
  username:"",
  password:""
});



const handleInputLogin=(e)=>{
  setLoginData((prev)=>(

  {...prev,[e.target.name]:e.target.value}
))
}

// handle login and use toast
const handleLogin=async ()=>{

// toast.success('Login Successfully!')
 const response=await dispatch(loginUserThunk(loginData));
//  console.log(response);
//  if(response?.payload?.userData?.token){
// navigate('/')
//  }
 

}





  return (
  <div className={styles.main_container}>
   <div className={styles.container}>
 

          <h1>please login..</h1>



{/* email */}

<label className={styles.inputGroup}>
  <MdMarkEmailUnread  className={styles.inputIcon} />
  <input 
  className={styles.inputField}
  type="text"
  name='username'
   placeholder="@vickykushvaha9" required
   value={loginData.username}
   onChange={handleInputLogin} />
</label>



{/*  password*/}
<label className={styles.inputGroup}>
  <MdOutlinePassword className={styles.inputIcon}/>
  <input
  className={styles.inputField}
    type="password"
    name='password'
    required
    placeholder="Password"
   
    pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
    title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
    value={loginData.password}
    onChange={handleInputLogin}
  />
</label>

<button className={styles.login_btn} onClick={handleLogin}>Login</button>

 <p> Have No Any Account..    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
   <Link to={'/signup'} style={{color:"skyblue" ,fontSize:"larger" }}>Register</Link></p>

   </div>
  </div>
  )
}

export default Login
