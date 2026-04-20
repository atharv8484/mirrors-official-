import { generateEmbeddings } from "../services/generateEmbeddings.services.js";
import { searchEmbeddings } from "../services/searchEmbeddings.service.js";
import ApiError from "../utils/apiError.js";


export async function searchController(req ,  res ,  next){ 
    console.log("in search controller") 
    let email =  req.user.email
    let destination = req.body.destination || "all folders"
    let searchquery =  req.body.search || ""
    destination.toLowerCase()
    console.log(email)
    if(!email){
        return next(new ApiError("unauthorized user" ,  401))
    }
    console.log("user is  authenticated")
    if(searchquery.length === 0){
        return next(new ApiError("search query is missing" ,  400))
    }
    console.log("search query is present")
    searchquery = searchquery.toLowerCase().trim()
    console.log(searchquery ,  destination)
    try {
        console.log("query is being processed")
        const emebeddigs =  await generateEmbeddings(searchquery)
        console.log("search  embeddings query is  generated ")
        console.log(emebeddigs.message)
        if(emebeddigs.message[0].values.length === 0 || emebeddigs.message[0].values === undefined){
            next(new ApiError("unable to generate search embeddings" ,  500))   
        }
        const searchResults =  await searchEmbeddings(emebeddigs.message[0].values , email , destination)
        console.log("search results are obtained")
        console.log(searchResults.message)
        return res.status(200).json({
            success:true,
            message:"here are your search results",
            data: searchResults.message
        })
    } catch (error) {
        next(error)
    }

    
}