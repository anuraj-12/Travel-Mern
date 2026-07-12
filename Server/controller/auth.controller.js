import jwt from "jsonwebtoken"
import { env } from "../config/env.js"
import bcrypt from "bcryptjs"
import { User } from "../models/userSchema.js"
import passport from "passport"
import {generateAccessToken , generateRefreshToken} from "../utils/generate-token.js"
import  {forgetOTP} from "../services/email-services.js"





export const userRegister = async (req ,res ,next) =>{
  try {
    const {username , email , password } = req.body
    const userExist =  await User.findOne({email})
    if(userExist){
      return res.status(401).json({message:"Email already exist"})
    }

    const hashPassword  = await bcrypt.hash(password , 12)

    const user = await User.create({
      username,
      email,
      password: hashPassword,
    });
    const accessToken = generateAccessToken(user)
    const refreshToken = generateRefreshToken(user)

    res.cookie("token", refreshToken ,{
      httpOnly:true,
      sameSite:'lax',
      maxAge:10*24*60*60*1000
    });

    return res.status(201).json({
      message: "Register Sucessfully",
      accessToken,
    });

    
  } catch (error) {
    return res.status(500).json({ message: error.message });
    next(error)
  }
}

export const userLogin  = async (req ,res ,next) =>{
  try {
    const {email , password} = req.body
    const userExist = await User.findOne({email})
    if(!userExist){
      return res.status(401).json({message:'User does not found'})
    }

    const accessToken = generateAccessToken(userExist)
    const refreshToken = generateRefreshToken(userExist)

    res.cookie("token", refreshToken ,{
      httpOnly:true,
      sameSite:'lax',
      maxAge:10*24*60*60*1000
    });

    const isMatch = await bcrypt.compare(
      password,
      userExist.password
    )
    if(!isMatch){
      return res.status(401).json({message:'Invalid credentails'})
    }

    return res.status(201).json({ message: "Login sucessfully", accessToken });

  } catch (error) {
    return res.status(500).json({message:error.message})
    next(error)
    
  }

}


export const refreshtoken = async (req ,res) =>{
  try {
    
    const refreshToken = req?.cookies?.token;
    if(!refreshToken){
      return res.status(401).json({message:"unauthorized"})
    }

    jwt.verify(refreshToken , env.REFRESH_TOKEN , 
      async(err , decoded) =>{
        if(err){
          return res.status(403).json({message:'Forbidden'})
        }

        const user =await User.findById(decoded.userId)

        if(!user){
          return res.status(401).json({ message: "user not found" });
        }

        const newAccessToken = generateAccessToken(user);
        return res
          .status(201)
          .json({ message: "Refresh Token verified", newAccessToken });

      })


  } catch (error) {
    console.log(error)
    return res.status(401).json({message:error.message})
    
  }
}

export const googleCallback = async (req ,res) =>{
  try {
    const user = req.user
    const accessToken = generateAccessToken(user)
    const refreshToken =  generateRefreshToken(user)
  
    user.refreshToken= refreshToken
    await user.save()

    res.cookie( 'token',refreshToken ,{
      httpOnly:true,
      sameSite:'lax'
    });
    res.redirect(`${env.UI_URL}/success-login?access_token=${accessToken} `);
    
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: error.message });
  }
}


 export const  Users = (req ,res) => {

  try {
      const user = req.user;
      return res.status(201).json({ user });
    
  } catch (error) {
    console.log(error)
  }}


export const userLogout =  (req,res) =>{

  res.clearCookie('token',{
    httpOnly:true,
    sameSite:'lax'
  })

  return res.status(200).json({
    message: "Logout successful", })
}

const generateOTP = () =>{
  return Math.floor(1000+Math.random() * 9000).toString()
}
// sentotp
export const sentOtp = async (req , res) =>{
  try {
    const {email} =  req.body
    const user = await User.findOne({email})
    if(!user){
      return res.status(401).json({message:"Email not found"})
    }

    const otp = generateOTP()

    user.restOtp = otp;
    user.expiryOtp = Date.now() + 5*60*1000; 

  
    await user.save()

    await forgetOTP(email , otp)

    return res.status(201).json({message:"Send OTP successfully. please check your Email"})

  } catch (error) {
    console.log(error)
    return res.status(500).json({message:error.message})
  }
}

export const verfiyOtp = async (req ,res) =>{
  try {
    const {otp}  =  req.body;
    const user = await User.findOne({restOtp:otp})
    if(!user){
      return res.status(401).json({message:"Invalid OTP"})
    }
    if(user.expiryOtp < Date.now()){
      return res.status(401).json({message:"OTP expired"})
    }

    return res.status(201).json({message:"OTP has been verified"})

    
  } catch (error) {
    console.log(error)
    return res.status(401).json({message:error.message})
  }
}

export const forgetPassword  = async(req ,res) =>{
  try{
  const {email , newPassword , confirmPassword} = req.body
  const user = await User.findOne({email})

  if(!user){
    return res.status(401).json({message:"user not found"})

  }
  if (newPassword !== confirmPassword){
    return res.status(401).json({message:"Password does not match!"})
  }
  
    if (user.expiryOtp < Date.now()) {
      return res.status(401).json({ message: "OTP expired" });
    }

   const passwordHashed = await bcrypt.hash(newPassword , 12);
   user.password = passwordHashed;
   user.restOtp = null
   user.expiryOtp = null
   await user.save()

   return res.status(201).json({message:"Forgot password successfully"})
  }
  catch (error){
    console.log(error)
  }
}


