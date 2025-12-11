import { createAsyncThunk } from "@reduxjs/toolkit";
import {axiosInstance} from '../../components/utilities/axiosInstance'

// 
import {toast} from 'react-hot-toast'

export const loginUserThunk = createAsyncThunk(
  'users/loginUserThunk',
  async ({username,password},{rejectWithValue}) => {

    try{
      const response =await axiosInstance.post('/user/login',{
        username,
        password
      })
       toast.success('user login sucessfull');
    //  console.log(response);
     return response.data ;
     
     
     
      
    }catch(error){
    console.log(error?.response?.data?.message);
    const errorOutput=error?.response?.data?.message
    toast.error(errorOutput);
    return rejectWithValue(errorOutput)
    
    }
    
  }
)


export const registerUserThunk=createAsyncThunk(
  'user/registerUserThunk',
  async({username,password,fullName,gender},{rejectWithValue})=>{

    try{
      const response=await axiosInstance.post('/user/register',{
        username,
        password,
        fullName,
        gender

      })
       toast.success('user register sucessful');
      return response.data ;
     

    }catch(error){
      console.log(error?.response?.data?.message);
    const errorOutput=error?.response?.data?.message
    toast.error(errorOutput);
    return rejectWithValue(errorOutput)
      
    }
  }
)




export const logoutUserThunk=createAsyncThunk('/users/logoutUserThunk',
  async(_,{rejectWithValue})=>{

 try{
  const response=await axiosInstance.post('/user/logout');
  toast.success('user lougout sucessfull');
  return response.data;

 }catch(error){
const errorOutput=error?.response?.data?.message;
toast.error(errorOutput);

return rejectWithValue(errorOutput)
 }

  }
)






export const userDetailsThunk=createAsyncThunk('/users/userDetailsThunk',
  async(_,{rejectWithValue})=>{

    try{
      const response=await axiosInstance.get('/user/user_profile');
      // toast.success('data fetched')
      return response.data;


    }catch(error){
      const errorOutput=error?.response?.data?.message
      // toast.error(errorOutput);
      return rejectWithValue(errorOutput)
    }
  }
)



export const allUserThunk=createAsyncThunk('users/allUserThunk',
  async(_,{rejectWithValue})=>{

    try{
      const response=await axiosInstance.get('/user/all_user');
      return response.data;

    }catch(error){
      const errorOutput=error?.response?.data?.message
      console.log(errorOutput);
      return rejectWithValue(errorOutput)
      
    }

  }
)