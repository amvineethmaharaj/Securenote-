import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import SignUp from './pages/SignUp'

import LoginHistory from './pages/LoginHistory'
import Trash from './pages/Trash'
import Settings from './pages/Settings'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import ResetPIN from './pages/ResetPIN'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/dashboard" exact element={<Home />} />
        <Route path="/login" exact element={<Login />} />
        <Route path="/signup" exact element={<SignUp />} />
        <Route path="/history" exact element={<LoginHistory />} />
        <Route path="/trash" exact element={<Trash />} />
        <Route path="/settings" exact element={<Settings />} />
        <Route path="/forgot-password" exact element={<ForgotPassword />} />
        <Route path="/reset-password/:token" exact element={<ResetPassword />} />
        <Route path="/reset-pin/:token" exact element={<ResetPIN />} />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  )
}

export default App
