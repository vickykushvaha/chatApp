import { createAsyncThunk } from '@reduxjs/toolkit'
import  {axiosInstance} from '../../components/utilities/axiosInstance'


export const sendMessageThunk = createAsyncThunk(
  'message/sendMessageThunk',
  async ({receiverId,message},{rejectWithValue}) => {

    try{
     
      const response=await axiosInstance.post(`/message/send/${receiverId}`,{
          // senderId,
          // receiverId,
          message
    })
    console.log(response.data);
    
    return response.data;


    }catch(error){
      const errorOutput=error?.response?.data?.message
      console.log(errorOutput);
      return rejectWithValue(errorOutput)
      

    }
    
  },
)




export const getMessageThunk=createAsyncThunk(
  'message/getMessageThunk',
  async({receiverId},{rejectWithValue})=>{


    try{
      const response=await axiosInstance.get(`/message/get_all_messages/${receiverId}`);
      return response.data;

    }catch(error){
      const errorOutput=error?.response?.data?.message;
      console.log(errorOutput);
      return rejectWithValue(errorOutput)
      
    }
  }
)
