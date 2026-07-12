import passport from "passport";
import {Strategy as GoogleStrategy} from "passport-google-oauth20"
import { User } from "../models/userSchema.js";
import { env } from "./env.js";

passport.use(
  new GoogleStrategy(
  {
  clientID:env.CLIENT_ID,
  clientSecret:env.CLIENT_SECRET,
  callbackURL:env.CALLBACK_URL

}, async(accessToken  , refreshToken , profile , done) =>{

  try {
    const user = await User.findOneAndUpdate(
      // find gar 
      { googleId: profile.id },
      
      // vetinas vane create gar or update gar
      {
        googleId: profile.id,
        username: profile.displayName,
        email: profile?.emails[0]?.value,
        picture: profile?.photos[0]?.value,
      },

      { upsert: true, new: true },
    );
    
    done(null , user)
  } catch (error) {
    done(error , null)
    
  }


}
  )

)