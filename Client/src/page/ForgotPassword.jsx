import { useState } from "react";
import { FaEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/Auth-Provider.jsx";
import { FcGoogle } from "react-icons/fc";
import "./Login.css";

const ForgotPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword1, setShowPassword1] = useState(false);

  const [user, setUser] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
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
      const response = await fetch("http://localhost:3000/forget", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
        credentials: "include",
      });
      const data = await response.json();
      if (response.ok) {
        toast.success(data.message);
        navigate("/login");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="Login-section">
      <div className="texts">
        <h3 className="login-head">Welcome back</h3>
        <p className="para-login">Please enter your details </p>
      </div>

      <form method="post" onSubmit={handleSubmit} className="login-form">
        <div className="email">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={user.email}
            onChange={handleChange}
            required
            className="email"
          />
        </div>
        <div className="password">
          <input
            type={showPassword ? "text" : "password"}
            name="newPassword"
            value={user.newPassword}
            onChange={handleChange}
            placeholder="New Password"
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
        <div className="password">
          <input
            type={showPassword ? "text" : "password"}
            name="confirmPassword"
            value={user.confirmPassword}
            placeholder="Confirm Password"
            onChange={handleChange}
            required
            className="passwords"
          />
          <span
            onClick={() => setShowPassword1(!showPassword1)}
            className="spna-login"
          >
            {showPassword1 ? <FaRegEye /> : <FaEyeSlash />}
          </span>
        </div>

        <button type="submit" className="button-reset">
          Reset Password
        </button>
      </form>
    </section>
  );
};

export default ForgotPassword;
