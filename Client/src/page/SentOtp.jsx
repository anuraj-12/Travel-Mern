import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./OTP.css"

const SentOtp = () => {
  const [user, setUser] = useState({
    email: "",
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
      const response = await fetch("http://localhost:3000/sentotp", {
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
        navigate("/verifyotp");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="sent-otp">
      <h2  className="head-send">Sent OTP.</h2>
      <form method="post" onSubmit={handleSubmit} className="form-send">
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={user.email}
          onChange={handleChange}
          className="emails"
          required
        />
        <button className="otp-button"> Send </button>
      </form>
    </section>
  );
};

export default SentOtp;
