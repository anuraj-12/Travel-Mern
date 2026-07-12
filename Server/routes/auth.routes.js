import {Router} from "express"
const router  = Router()
import passport from "passport"
import * as authController from "../controller/auth.controller.js"
import { verfiyMiddleware } from "../middleware/verify-middleware.js"
import { validate } from "../middleware/verify-zodmiddleware.js"
import { login,signIn } from "../validator/zod.validate.js"


router.route("/register").post(validate(signIn), authController.userRegister);
router.route("/login").post(validate(login), authController.userLogin);
router.route("/refresh").post(authController.refreshtoken)

router.route("/user").get(verfiyMiddleware ,authController.Users);

router.route("/logout").post(authController.userLogout)

router.route("/sentotp").post(authController.sentOtp)
router.route("/verifyotp").post(authController.verfiyOtp)
router.route("/forget").post(authController.forgetPassword)


router.route("/google").get(passport.authenticate('google',{
  scope:['profile', 'email']
}))


router.route("/google/callback").get(passport.authenticate('google',{
  session:false,
  failureRedirect:'/login'
}), authController.googleCallback )


export const authRouter = router


