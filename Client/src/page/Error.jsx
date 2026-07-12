import React from 'react'
import {NavLink}  from "react-router-dom"
import "./error.css"

const Error = () => {
  return (
    <div className='container'>
      <h2 className="head"> 404 Page not found </h2>
       
      <button className='button'><NavLink to="/" className='text-white'> Go to Home</NavLink> </button>
    </div>
  )
}

export default Error
