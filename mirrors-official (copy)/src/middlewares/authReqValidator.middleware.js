import ApiError from "../utils/apiError.js"

export async function authReqValidator(req ,  res  ,  next) {
    console.log("auth validator middleware" , req.url )
    console.log(req.body)
    if(req.url === "/singup"){
        const {fullname ,  email ,  password} = req.body
        if(!fullname || !email || !password){
            return next(new ApiError("All fields are required" ,  400))
        }
        next()
    }else if(req.url === "/login"){
        const { email ,  password} = req.body
        if(!email || !password){
            return next(new ApiError("All fields are required" ,  400))
        }
        next()
    }else{
        next(new ApiError("Invalid url" ,  404))
    }
}
