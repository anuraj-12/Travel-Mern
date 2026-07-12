import React from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../store/Auth-Provider'
const Logout = () => {
  const navigate =  useNavigate()
  const {userLogout} = useAuth()
useEffect(() => {
  
  userLogout();
  navigate("/");

 
}, [navigate]);
}

export default Logout
