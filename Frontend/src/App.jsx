import React, { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import ChatPage from './pages/ChatPage'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import { useAuthStore } from './store/useAuthStore'
import { Toaster } from 'react-hot-toast'

const App = () => {
  const { checkAuth, isCheckingAuth, authUser } = useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [checkAuth])
  console.log({ authUser })

  if (isCheckingAuth) {
    // here the loader will come
    return ("Loading...")
  }
  return (
    <>
      <Routes>
        <Route path='/' element={authUser ? <ChatPage /> : <Navigate to={"/login"} />} />
        <Route path='/login' element={!authUser ? <Login /> : <Navigate to={"/"} />} />
        <Route path='/signup' element={!authUser ? <SignUp /> : <Navigate to={"/"} />} />
      </Routes>
      {/* Toast for popUps */}
      <Toaster />
    </>
  )
}

export default App
