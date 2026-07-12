import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./OTP.css";

const VerifyOtp = () => {
  const [user, setUser] = useState({
    otp1: "",
    otp2: "",
    otp3: "",
    otp4: "",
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
    const otp = user.otp1 + user.otp2 + user.otp3 + user.otp4;
    try {
      const response = await fetch("http://localhost:3000/verifyotp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({otp}),

        credentials: "include",
      });

      const data = await response.json();
      if (response.ok) {
        toast.success(data.message);
        navigate("/resetpassword");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="verify-otp">
      <h2 className="head-send">OTP Verification.</h2>
      <form method="post" onSubmit={handleSubmit} className="form-verify">
        <div className="otp-verify-div">
          <input
            type="text"
            name="otp1"
            maxLength="1"
            value={user.otp1}
            onChange={handleChange}
            className="otp"
            required
          />
          <input
            type="text"
            name="otp2"
            maxLength="1"
            value={user.otp2}
            onChange={handleChange}
            className="otp"
            required
          />
          <input
            type="text"
            name="otp3"
            maxLength="1"
            value={user.otp3}
            onChange={handleChange}
            className="otp"
            required
          />
          <input
            type="text"
            name="otp4"
            maxLength="1"
            value={user.otp4}
            onChange={handleChange}
            className="otp"
            required
          />
        </div>

        <div className="button-verify">
          <button className="otp-button"> Send </button>
        </div>
      </form>
    </section>
  );
};

export default VerifyOtp;
