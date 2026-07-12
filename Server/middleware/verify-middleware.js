import jwt from "jsonwebtoken"
import {User} from "../models/userSchema.js"
import bcrypt from "bcryptjs"
import {env} from "../config/env.js"



export const verfiyMiddleware = async (req , res , next) =>{

 try {
  const authHeader = req.header('Authorization')
  if(!authHeader){
    return res.status(401).json({message:"Unauthorized http and token"})
  }

  const token  = authHeader.split(" ")[1] 
  const decoded = jwt.verify(token , env.ACCESS_TOKEN);
  const user = await User.findOne({username:decoded.username}).select({password:0})
  if(!user){
    return res.status(401).json({message:"User not found"})
  }

  req.user = user
  req.token = token
  
  next()
 } catch (error) {
  console.log(error)
  return res.status(401).json({ message: "Invalid or expired token" });
 }
  
}