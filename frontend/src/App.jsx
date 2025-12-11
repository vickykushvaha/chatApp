
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import SignUp from './pages/authentication/SignUp'

import Login from './pages/authentication/Login'

// use toaster
import {Toaster} from 'react-hot-toast'

import { useEffect } from 'react'
// use react redux
import { useDispatch } from 'react-redux'
import { loginUserThunk, userDetailsThunk } from './redux/slice/user.thunk'
import ProtectedRoute from './components/utilities/ProtectedRoute'








function App() {

  const dispatch=useDispatch()


//  login ka
useEffect(()=>{
  dispatch(loginUserThunk())

});

// onlyOne USER
useEffect(()=>{
  dispatch(userDetailsThunk())
})

// all user
// useEffect(()=>{
//   dispatch(allUserThunk())
// })
  


  return (
   <>
<Toaster position="top-center" reverseOrder={false} />
   {/* tailwind work sucessfully */}
   <BrowserRouter>
  <Routes>
    <Route path={'/'} element={<ProtectedRoute><Home/></ProtectedRoute>} />
    <Route path={'/signup'} element={<SignUp/>} />
    <Route path={'/login'}   element={<Login/>}/>
  </Routes>
  </BrowserRouter>
   </>
  )
}

export default App
