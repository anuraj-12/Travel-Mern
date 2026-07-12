import React, { useEffect, useState } from "react";
import { FaEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { toast } from "react-toastify";
import { useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../store/Auth-Provider.jsx";
import { FcGoogle } from "react-icons/fc";
import "./Login.css";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const { storeToken } = useAuth();

  const handleChanage = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setUser({
      ...user,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
        credentials: "include",
      });

      const data = await response.json();
      console.log(data)

      if (response.ok) {
        storeToken(data.accessToken);
        toast.success(data.message);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleGoogleLogin = () => {
    try {
      const ApiURL = "http://localhost:3000/google";
      window.location.href = ApiURL;
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="Login-section">
      <div className="texts">
        <h3 className="login-head">Welcome back</h3>
        <p className="para-login">Sign in to continue your adventure</p>
      </div>

      <form method="post" onSubmit={handleSubmit} className="login-form">
        <div className="username">
          <input
            type="text"
            name="username"
            placeholder="Full Name"
            value={user.username}
            onChange={handleChanage}
            className="username"
          />
        </div>
        <div className="email">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={user.email}
            onChange={handleChanage}
            required
            className="email"
          />
        </div>
        <div className="password">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChanage}
            required
            className="passwords"
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="spna-login"
          >
            {showPassword ? <FaRegEye /> : <FaEyeSlash />}
          </span>
        </div>

        <button type="submit" className="button-login">
          Register
        </button>
      </form>

      <p className="paras-login">
        You already have account?
        <NavLink to="/login" className="navlink-login">
          login
        </NavLink>
      </p>

      <button onClick={handleGoogleLogin} className="google-login">
        <FcGoogle className="icon" />
        Login With Google
      </button>
    </section>
  );
};

export default Register;
