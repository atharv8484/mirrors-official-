import fs from "fs/promises";
import path from "path";
import { usersData } from "../db/readDataBase.db.js";
import ApiError from "../utils/apiError.js";

export async function updateUser(user) {
  try {
    usersData[user.email] = {
      fullname: user.fullname,
      email: user.email,
      password: user.password,
      folders: ["travel", "personal", "work" ,  "miscellaneous"],
    };
    console.log(usersData)

    let newData = JSON.stringify(usersData, null, 2);
    await fs.writeFile(
      path.resolve("src/db", "database.json"),
      newData,
      "utf-8"
    );
    return "user is successfully added please login";    

  } catch (error) {
    throw new ApiError("unable to  write to database file", 500);
  }
}
