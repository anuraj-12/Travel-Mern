import nodemailer from "nodemailer"
import { env } from "../config/env.js"

const transportor =  nodemailer.createTransport({
  service:'gmail',
  auth:{
    user:env.USER_EMAIL,
    pass:env.USER_PASS
  }
})

export const forgetOTP = async (email , otp) =>{
const sendGmail =  await transportor.sendMail({
  from:env.USER_EMAIL,
  to:email,
  subject:'Forget Password OTP',
  text:`Your OTP is ${otp} `
})

}