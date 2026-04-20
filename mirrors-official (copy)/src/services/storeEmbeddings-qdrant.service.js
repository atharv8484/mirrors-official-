import { client } from "../config/qdrant.config.js";
import ApiError from "../utils/apiError.js";

export async function storeEmbeddings(embeddingVector, imageId , email ,   folder) {
    try {
        console.log("storing embeddings to qdrant");
        // console.log(embeddingVector);
        console.log(imageId);
        console.log(email);
        console.log(folder);
        console.log(embeddingVector);
        console.log(embeddingVector.length);
        await client.upsert("Images" ,  {
            wait: true,
            points:[
                {
                    id: Date.now(),
                    vector: embeddingVector,
                    payload: {
                        folder: folder,
                        email: email,
                        imageId: imageId
                    }
                }
            ]
        })
        console.log("embeddings stored to qdrant successfully");
        return {
            success:true,
            message:"embeddings stored successfully"
        }
    } catch (error) {
        console.log(error)
        throw new ApiError("unable to store embeddings to qdrant", 500);
    }
}