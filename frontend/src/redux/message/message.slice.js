import { createSlice } from '@reduxjs/toolkit'
import { getMessageThunk, sendMessageThunk } from './message.thunk';

const initialState = {
 buttonLoading:true,
  isAuthenticated:false,
  messages:[]
}

export const messageSlice = createSlice({
  name: 'message',
  initialState,
  reducers: {
    //socket .io
    setNewMessages:(state,action)=>{
      const oldMessages=state.messages ?? [];
      state.messages=[...oldMessages,action.payload]
    }
    
  },
  extraReducers:(builder)=>{

    builder.addCase(sendMessageThunk.pending,(state,action)=>{
        // console.log('pending');
        state.buttonLoading=true
        
    })

      //  VVi     // chek 
builder.addCase(sendMessageThunk.fulfilled, (state, action) => {
  state.buttonLoading = false;
  const oldMessages = state.messages ?? [];
  state.messages = [...oldMessages, action.payload?.responseData];
});

    builder.addCase(sendMessageThunk.rejected,(state,action)=>{
        // console.lo("rejected");
        state.buttonLoading=false;
        
    })


    // all messages here
    builder.addCase(getMessageThunk.pending,(state,action)=>{
      // console.log('pending message');
      state.buttonLoading=true;
    })

      builder.addCase(getMessageThunk.fulfilled,(state,action)=>{
      // console.log('fulfilled message');
      state.buttonLoading=false;
      // console.log(action.payload)
      state.messages=action.payload?.responseData?.messages
    })

      builder.addCase(getMessageThunk.rejected,(state,action)=>{
      // console.log('rehjected message');
      state.buttonLoading=false;
    })
  }
})


export const { setNewMessages } = messageSlice.actions

export default messageSlice.reducer