import path from "path";    
import ApiError from "../utils/apiError.js";
import { imgToText } from "../services/imageToText.services.js";
import { generateEmbeddings } from "../services/generateEmbeddings.services.js";
import { storeEmbeddings } from "../services/storeEmbeddings-qdrant.service.js";


async function uploadImage(req ,  res , next) {
    console.log(path.resolve("public" ,  "/upload"));
    let {destinationFolder ,  description} = req.body
    let filename = req.file.filename
    
    try {
        const imageCaption = await imgToText(filename ,  description || "")
        console.log("Image captioning result:");
        console.log(imageCaption.message)  
        const embeddings =  await generateEmbeddings(imageCaption.message)
        console.log("Embeddings generation result:");
        console.log(embeddings.message)
        const qdrantResponse = await storeEmbeddings(embeddings.message[0].values ,  filename ,  req.user.email ,  destinationFolder)    
        console.log("Qdrant storage result:");
        console.log(qdrantResponse.message)
        return res.status(200).json({
            success:true,
            message:"File uploaded successfully",
        })        
    } catch (error) {
        next (error)
    }

}

export const uploadImageController = uploadImage