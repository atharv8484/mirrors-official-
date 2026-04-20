import fs from "fs/promises"
import ApiError from "../utils/apiError.js"


export async function deleteImage(src) {
    try {
        await fs.unlink(src)
        return {
            succes:true,
            message:"Image file deleted successfully"
        }
    } catch (error) {
        throw error
    }
}