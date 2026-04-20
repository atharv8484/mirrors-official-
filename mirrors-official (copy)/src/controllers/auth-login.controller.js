import jwt from "jsonwebtoken"
import { usersData } from "../db/readDataBase.db.js"
import ApiError from "../utils/apiError.js"
async function  auth_login(req ,  res ,  next){
    try {
        if(usersData[req.body.email] && usersData[req.body.email].password === req.body.password){
            const token = jwt.sign({email: req.body.email} ,  
                process.env.JWT_SECRET_KEY ,  
                {expiresIn:"1d"})
            res.cookie("token" ,  token ,  {
                httpOnly: true,
                secure: true, 
                sameSite: "lax",
                maxAge: 24 * 60 * 60 * 1000 
            })
            res.status(200).json({
                success:true,
                message:"login successfull"
            })
        }else{
            return next(new ApiError("Invalid email or password" ,  400))
        }
    } catch (error) {
        next(error)
    }
    
}

export const auth_loginController = auth_login