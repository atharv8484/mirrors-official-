import { client } from "../config/qdrant.config.js";
import ApiError from "../utils/apiError.js";


export async function searchEmbeddings(queryVector, email, folder) {
  let must = [{ key: "email", match: { value: email } }];
  if (folder !== "all folders") {
    must.push({ key: "folder", match: { value: folder } });
  }
  try {
    const searchResults = await client.search("Images", {
      vector: queryVector,
      limit: 10,
      filter: {
        must: must,
      },
    });
    console.log("search results from qdrant:", searchResults);
    let images = searchResults.map(obj => {
      return {
        imageUrl: `public/uploads/${obj.payload.imageId}`,  
        folder:obj.payload.folder ,
        id:obj.id
      }
    });
    // console.log(images)
    return {
      success: true,
      message: images,
      
    };
  } catch (error) {
    console.log(error)
    throw error;
  }
}
