import {QdrantClient} from '@qdrant/js-client-rest';
import ApiError from "../utils/apiError.js";


const client = new QdrantClient({
    url: process.env.QDRANT_URL,
    apiKey: process.env.QDRANT_DB,
});

// try {
//     const result = await client.getCollections();
//     console.log('List of collections:', result.collections);
// } catch (err) {
//     console.error('Could not get collections:', err);
// }

export {client}

export async function listCollentions(){
    console.log(process.env.QDRANT_DB)
    try {
        const result = await client.getCollections();
        console.log(`List of the collections:`, result.collections);
    } catch (error) {
        console.log(error)
        throw new ApiError("unable to fetch qdrant collections", 500);
    }
}

export async function createQdrantCollection() {
    try {
        await client.createCollection("Images", {
            vectors: { size:3072 , distance: "Cosine" },
        });
        console.log("qdrant Collection created");
    } catch (error) {
        throw new ApiError("unavle to create qdrant collection", 500);
    }
} 