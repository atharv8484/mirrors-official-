import fs from "fs/promises";
import path from "path";

const filePath = path.resolve("src/db", "database.json");

async function readFile() {
  try {
    const data  =  await fs.readFile(filePath, "utf-8");    
    return JSON.parse(data);
  } catch (error) {
    console.log("error in read file")
    throw error
  }
}

export const usersData  = await readFile()