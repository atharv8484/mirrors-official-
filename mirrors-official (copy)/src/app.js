// imports
import express from "express";
import path from "path";
import dotenv from "dotenv";
import ejs from "ejs";
import cookieParser from "cookie-parser";
import fs from "fs/promises";

dotenv.config();

import login_singupRoute from "./routes/login-singupRoutes.js";
import uploadRoute from "./routes/uploadRoute.js";
import { errorHandler } from "./middlewares/errorhandler.middleware.js";
import { authCookieValidator } from "./middlewares/authCookieValidator.middleware.js";
import ApiError from "./utils/apiError.js";
import { usersData } from "./db/readDataBase.db.js";
import { client } from "./config/qdrant.config.js";
import {
  createQdrantCollection,
  listCollentions,
} from "./config/qdrant.config.js";
import { searchController } from "./controllers/search.controller.js";
import { deleteImageController } from "./controllers/deleteImage.controller.js";

// file path
const _public = path.resolve("public");
const _views = path.resolve("src", "views");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());

// ejs
app.set("view engine", "ejs");
app.set("views", _views);

// public folder
app.use("/public", express.static(_public));

// routes middleware
app.use("/auth", login_singupRoute);
app.use("/upload", uploadRoute);

//routes
app.route("/")
.get(authCookieValidator, (req, res) => {
  res.render("main");
})
.post(authCookieValidator, searchController);

app.route("/deleteImage") 
.put(authCookieValidator ,  deleteImageController)

// await createQdrantCollection()

// await client.createPayloadIndex("Images", {
//   field_name: "email",
//   field_schema: "keyword",
// });

// await client.createPayloadIndex("Images", {
//   field_name: "folder",
//   field_schema: "keyword",
// });

await listCollentions();
app.use(errorHandler);

app.listen(port, () => {
  console.log(`http://127.0.0.1:${port}`);
});
