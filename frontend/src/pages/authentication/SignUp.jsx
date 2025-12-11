import React, { useState } from 'react'
import styles from '../authentication/auth.module.css'
import { FaRegUser } from "react-icons/fa";
import { MdOutlinePassword } from "react-icons/md";
import { MdMarkEmailUnread } from "react-icons/md";
import {Link, useNavigate} from 'react-router-dom'

// use registerThunk
import {useDispatch} from 'react-redux'
import {registerUserThunk} from  '../../redux/slice/user.thunk'
import toast from 'react-hot-toast';



function SignUp() {
  const dispatch=useDispatch();
  const navigate=useNavigate()

const [signupData,setSignupData]=useState({
  fullName:"",
  username:"",
  password:"",
  gender:"male",
  confirmPassword:""

});




const handleInputSignup=(e)=>{
  setSignupData((prev)=>(
    {...prev,[e.target.name]:e.target.value}
))
};



// handle register using asycThunk , redux
const handleRegister=async()=>{
  if(signupData.password !==signupData.confirmPassword){
    return toast.error("password and confirm password do not match")
  }
  const response=await dispatch(registerUserThunk(signupData))
  // console.log(response?.payload?.userData);
  if(response?.payload?.userData){
    navigate('/')
  
  }
  
}


   return (
  <div className={styles.main_container}>
   <div className={styles.container}>
 

          <h1>please Register..</h1>
  <label className={styles.inputGroup}>
 <FaRegUser className={styles.inputIcon} />

  <input
  className={styles.inputField}
    type="text"
    required
    name='fullName'
    placeholder="full name"
    pattern="[A-Za-z][A-Za-z0-9\-]*"
   
    title="Only letters, numbers or dash"
    value={signupData.fullName}
    onChange={handleInputSignup}
  />
</label>


{/* username */}

<label className={styles.inputGroup}>
  <MdMarkEmailUnread  className={styles.inputIcon} />
  <input 
  className={styles.inputField}
  type="text"
  name='username'
   placeholder="vickykushvaha9@" required 
   value={signupData.username}
   onChange={handleInputSignup}
   
   />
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
    value={signupData.password}
    onChange={handleInputSignup}
  />
</label>


{/* confirm password*/}
<label className={styles.inputGroup}>
  <MdOutlinePassword className={styles.inputIcon}/>
  <input
  className={styles.inputField}
    type="password"
    name='confirmPassword'
    required
    placeholder="confirm Password"
   
    pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
    title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
    value={signupData.confirmPassword}
    onChange={handleInputSignup}
  />
</label>



{/*gender*/}
{/* <label className={styles.inputGroup}>
  <MdOutlinePassword className={styles.inputIcon}/>
  <input
  className={styles.inputField}
    type="radio"
    name='gender'
    required
    placeholder="select gender"
    
    
    value={signupData.gender}
    onChange={handleInputSignup}
  />
  
</label> */}
<div className={styles.inputGroup}>
  <label className={styles.genderLabel}>Gender:</label>

  <div className={styles.genderOptions}>
    <label className={styles.genderOption}>
      <input
        type="radio"
        name="gender"
        value="male"
        checked={signupData.gender === "male"}
        onChange={handleInputSignup}
        required
      />
      Male
    </label>

    <label className={styles.genderOption}>
      <input
        type="radio"
        name="gender"
        value="female"
        checked={signupData.gender === "female"}
        onChange={handleInputSignup}
        required
      />
      Female
    </label>
  </div>
</div>









<button className={styles.login_btn} onClick={handleRegister}>Register</button>

 <p>Already have an Account..    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
   <Link to={'/login'} style={{color:"skyblue" ,fontSize:"larger" }}>Login</Link></p>

   </div>
  </div>
  )
}

export default SignUp
