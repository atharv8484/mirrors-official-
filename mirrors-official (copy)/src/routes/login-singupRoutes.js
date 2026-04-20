import express from "express"
import { auth_signupController} from "../controllers/auth-signup.controller.js"
import { authReqValidator } from "../middlewares/authReqValidator.middleware.js"
import { auth_loginController } from "../controllers/auth-login.controller.js"

const router =  express.Router()

router.route("/")
.get((req ,  res)=>{
    res.render("login-singup")
})

// router.get("/getUsers")

router.route("/singup")
.post(authReqValidator ,auth_signupController)

router.route("/login")
.post(authReqValidator ,auth_loginController)

export default router