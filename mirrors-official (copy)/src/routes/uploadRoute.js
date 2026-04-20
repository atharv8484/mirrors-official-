import express from "express"
import { authCookieValidator } from "../middlewares/authCookieValidator.middleware.js"
import ApiError from "../utils/apiError.js"
import fs from "fs/promises"    
import path from "path"
import { usersData } from "../db/readDataBase.db.js"
import { uploadImageController } from "../controllers/upload.controller.js"
import { upload } from "../middlewares/multer.middleware.js"


const router =  express.Router()

router.route("/")
.get(authCookieValidator , (req ,  res)=>{
    console.log(req.user)
    res.render("upload")
})

router.route("/updateFolder")
.post(authCookieValidator ,  (req ,  res)=>{
    console.log(path.resolve("src/db" ,  "database.json") )
    let email = req.user.email
    let folderName = req.body.folderName
    console.log(folderName)
    folderName =  folderName.toLowerCase()
    console.log(folderName)
    try {
        if(!folderName){
            throw new ApiError("Folder name is required" , 400)
        }
        usersData[email].folders.push(folderName)
        console.log(usersData[email].folders)
        let newData = JSON.stringify(usersData ,  null ,  2)
        fs.writeFile(path.resolve("src/db" ,  "database.json") ,  newData ,  "utf-8")
        res.status(200).json({
            success:true,
            message:`folder ${folderName} is added for user ${email}`
        })        
    } catch (error) {
        console.log(error)
        const response = {
            success:false,
            message:err.message || "Internal server error"
        }
        res.status(500).json(response)

    }

})

router.route("/uploadImage")
.post(authCookieValidator ,upload.single('file'), uploadImageController)

router.route("/getAllFolders")
.post(authCookieValidator ,  (req ,  res)=>{
    let email = req.user.email  
    let folders = usersData[email].folders
    res.status(200).json({
        success:true,
        folders
    })
})

export default router