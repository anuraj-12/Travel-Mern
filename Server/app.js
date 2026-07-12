import express from "express"
import cookieParser from "cookie-parser"
import { env } from "./config/env.js"
import { userDB } from "./utils/db.js"
import passport from "passport"
import "./config/passport.js"
import {errorMIddleware} from "./middleware/error-midddleware.js"
import { authRouter } from "./routes/auth.routes.js"
import cors from "cors"


const app = express()
const PORT = env.PORT

await userDB()

const corsOption = {
  origin:env.UI_URL,
  methods:"POST , GET , PATCH , PUT , DELETE",
  credentials:true
}

app.use(express.json())
app.use(cookieParser())
app.use(cors(corsOption));
app.use(passport.initialize())


app.use(authRouter);

app.use(errorMIddleware)
app.listen(PORT , () =>{
  console.log(`Server running on address http://localhost:${PORT}`)
})











