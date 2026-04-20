import { client } from "../config/qdrant.config.js";
import ApiError from "../utils/apiError.js";

export async function deleteEmbeddings(id) {
    console.log(id)
    id =  Number(id)
  try {
    const result = await client.delete("Images", {
      points: [id],
      wait:true
    });
  
  

    console.log("image deleted from qdrant successfully", result);
    return {
      success: true,
      message: "image deleted successfully",
      deletedId: id,
    };
  } catch (error) {
    console.error("Qdrant delete error:", error);
    throw new ApiError("Failed to delete image from Qdrant", 500);
  }
}
