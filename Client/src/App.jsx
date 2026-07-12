import React from 'react'
import {BrowserRouter as Router , Routes , Route} from "react-router-dom"
import Home from "./page/Home"
import About from "./page/About"
import Contact from "./page/Contact"
import ForgotPassword from './page/ForgotPassword'
import Login from './page/Login'
import Register from './page/Register'
import Logout from './page/Logout'
import SuccessLogin from './page/SuccessLogin'
import SentOtp from './page/SentOtp'
import Error from './page/Error'
import VerifyOtp from './page/VerifyOtp'
import Header from './components/Header'

const App = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/success-login" element={<SuccessLogin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/logout" element={<Logout />} />

        <Route path="/resetpassword" element={<ForgotPassword />} />
        <Route path="/sentotp" element={<SentOtp />} />

        <Route path="/verifyotp" element={<VerifyOtp />} />

        <Route path="*" element={<Error />} />
      </Routes>
    </Router>
  );
}

export default App
