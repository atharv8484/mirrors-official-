import { usersData } from "../db/readDataBase.db.js";
import { updateUser } from "../services/dataBase-operations.db.js";
import ApiError from "../utils/apiError.js";



async function auth_signup(req ,  res ,  next){
    try {
        const {fullname ,  email ,  password} = req.body
        if(usersData[email]){
            return next(new ApiError("User already exists" ,  400))
        }
        let upUser = await updateUser({fullname ,  email ,  password})   
        res.status(201).json({ 
            success:true,
            message: upUser
        })
    } catch (error) {
        next(error)
    }
}


export const auth_signupController = auth_signup