import jwt from "jsonwebtoken"
import ApiError from "../utils/apiError.js"


export async function authCookieValidator(req ,  res  ,  next) {
    // console.log("auth validator middleware" , req.url )
    try {
        let token = req.cookies.token
        if(!token){
            return next(new ApiError("Unauthorized" ,  401))
        }
        const decoded = jwt.verify(token ,  process.env.JWT_SECRET_KEY)
        req.user = decoded
        next()
    } catch (error) {
        console.log(error)
        next(error)
    }
    
}