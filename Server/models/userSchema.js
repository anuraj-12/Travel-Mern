import {model , Schema } from "mongoose"
import passport from "passport"

const userSchema = new Schema({

  googleId: {
    type: String,
    unique:true,
    sparse:true
  },

  username: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
  },
  restOtp: String,
  expiryOtp: Date,
  picture: String,
});


export const User = model('User' , userSchema);