import { deleteEmbeddings } from "../services/deleteEmbeddings.service.js";
import { deleteImage } from "../services/deleteImage.services.js";
import ApiError  from "../utils/apiError.js";

export async function deleteImageController(req, res, next) {
  console.log("delete image controller");
  let { id, src } = req.body;

  console.log(id ,  src)
  if (!id || !src) {
    next(new ApiError("Image id and src is required", 400));
  }
  try {
    console.log("src and imageId is not empty");
    await deleteEmbeddings(id);
    console.log("embeddings deleted");
    await deleteImage(src);
    console.log("image is delteed");
    res.status(200).json({
      success: true,
      message: `Image  deleted successfully`,
    });
  } catch (error) {
    console.log(error)
    next(new ApiError(error.message ,  400))
  }
}
