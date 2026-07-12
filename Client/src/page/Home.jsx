import React from 'react'
import {NavLink}  from "react-router-dom"
import "./home.css"
import {useAuth} from "../store/Auth-Provider"

const Home = () => {
  const {user} = useAuth()
  return (
    <section className="hero-section">
      <div className="detalis">
          {user && <span className="span-user"> Welcome, {user?.username}</span>} 
        <h1 className="hero-head">The Art of Hiring </h1>
        <p className="para-hero">
          Do you need an arist to breathe art into your product marketing
          campaign or creative project?Here's the super easy platform to find
          the prefect illustator 2D , 3D arist.
        </p>
        <div className="buttons">
          <NavLink to="/contact" className="button-hero">
            {" "}
            HIRE ARTIST{" "}
          </NavLink>
          <NavLink to="/contact" className="button-hero">
            {" "}
            Contact Us{" "}
          </NavLink>
        </div>
      </div>
      <div className="images">
        <img
          src="./Hero.png"
          alt="hero section images"
          height="400ox"
          width="500px"
        />
      </div>
    </section>
  );
}


export default Home
