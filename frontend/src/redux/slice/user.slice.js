             import { createSlice } from '@reduxjs/toolkit'
             import { allUserThunk, loginUserThunk, logoutUserThunk, registerUserThunk, userDetailsThunk } from './user.thunk';
             
             
             
             
             const initialState = {
               isAuthenticate:false,
               screenLoading:true,
               userProfile:null,
               otherUsers:null,
               buttonLoading:false,
          
                
              //  selectedUser:null,
               selectedUser:JSON.parse(localStorage.getItem("selectedUser"))
             
             }
             
             export const userSlice = createSlice({
             name: 'user',
             initialState,
             reducers: {
              setSelectedUser:(state,action)=>{
                localStorage.setItem("selectedUser",JSON.stringify(action.payload))
                state.selectedUser=action.payload;
               
               },
              

              
             },


// extra reducer    from  asyncThunk
          extraReducers: (builder) => {


  // when user login
    builder.addCase(loginUserThunk.pending,(state,action)=>{
        state.buttonLoading=true
        state.isAuthenticate=false
    })
   
    builder.addCase(loginUserThunk.fulfilled, (state, action) => {
          state.screenLoading=false;
          state.isAuthenticate=true;
          state.buttonLoading=false
            state.userProfile=action.payload?.userData
          //  const data=state.userProfile=action.payload?.userData
            // console.log(data);

             
   
   
    })

    builder.addCase(loginUserThunk.rejected,(state,action)=>{
        state.buttonLoading=false
        state.screenLoading=false
    })



    // register user
    builder.addCase(registerUserThunk.pending,(state,action)=>{
      state.buttonLoading=true;
      
    })
    builder.addCase(registerUserThunk.fulfilled,(state,action)=>{
     state.buttonLoading=false;
     state.isAuthenticate=true;
     state.userProfile=action.payload?.userData;
     
      
    })
    builder.addCase(registerUserThunk.rejected,(state,action)=>{
      state.buttonLoading=false
      
    })


// logout user
builder.addCase(logoutUserThunk.pending,(state,action)=>{
  state.buttonLoading=false
})
builder.addCase(logoutUserThunk.fulfilled,(state,action)=>{
  state.userProfile=null;
  state.selectedUser=null;
  state.otherUsers=null;
  localStorage.clear();
  
  state.isAuthenticate=false

})
builder.addCase(logoutUserThunk.rejected,(state,action)=>{
  state.buttonLoading(false)
})





// userprofile here
builder.addCase(userDetailsThunk.pending,(state,action)=>{
 
  
})

builder.addCase(userDetailsThunk.fulfilled,(state,action)=>{

  state.screenLoading=false;
   state.isAuthenticate=true;
 state.userProfile=action.payload?.userProfile;

   
  
})


builder.addCase(userDetailsThunk.rejected,(state,action)=>{
  // console.log('rejected');
  state.screenLoading=false
  
})


// all user 
builder.addCase(allUserThunk.pending,(state,action)=>{
  // console.log('pending');
  state.screenLoading=true;
  
})
builder.addCase(allUserThunk.fulfilled,(state,action)=>{
  // console.log('fulfields');
  state.screenLoading=false;
  state.otherUsers=action?.payload?.allUser
  // console.log(action.payload);
  
})
builder.addCase(allUserThunk.rejected,(state,action)=>{
  // console.log('rejected');
  state.screenLoading=false;
  
})

          },

           })


           export const { setSelectedUser} = userSlice.actions

          export default userSlice.reducer