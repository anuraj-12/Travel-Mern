import React, { useEffect, useState } from "react";
import { FaEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { toast } from "react-toastify";
import { useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../store/Auth-Provider.jsx";
import { FcGoogle } from "react-icons/fc";
import "./Login.css"

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState({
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
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
        credentials: "include",
      });
      const data = await response.json();
      if (response.ok) {
        storeToken(data.accessToken);
        toast.success(data.messsage);
        navigate("/");
      } else {
        toast.error(data.messsage);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleGoogleLogin = () => {
    try {
      setIsLoading(true);
      const ApiURL = "http://localhost:3000/google";

      window.location.href = ApiURL;
    } catch (error) {
      console.log("Error Occured login with google :", error);
    }
  };


  return (
    <section className="Login-section">
      <div className="texts">
        <h3 className="login-head">Welcome back</h3>
        <p className="para-login">Sign in to continue your adventure</p>
      </div>

      <form method="post" onSubmit={handleSubmit} className="login-form">
        <div className="email">
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChanage}
            placeholder="Email Address"
            required
            className="email"
          />
        </div>
        <div className="password">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={user.password}
            onChange={handleChanage}
            placeholder="Password"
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
        <div className="forgot">
          <label>
            <input type="checkbox" name="remember" />
            Remember me
          </label>

          <NavLink to="/sentotp" className="text-forget">
            Forgot password?
          </NavLink>
        </div>

        <button type="submit" className="button-login">
          {" "}
          Login{" "}
        </button>
      </form>

      <p className="paras-login">
        You don't have account?
        <NavLink to="/register" className="navlink-login">
          register
        </NavLink>
      </p>

      <button onClick={handleGoogleLogin} className="google-login">
        <FcGoogle className="icon" />
        Login With Google
      </button>
    </section>
  );
};


export default Login;
