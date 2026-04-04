import dotenv from "dotenv";
dotenv.config();

// import * as http from "node:http";

// const server = http.createServer((request, response) => {
//   if (request.url == "/ping") {
//     response.statusCode = 200;
//     response.setHeader("Content-Type", "application/json");
//     response.end(JSON.stringify({ message: "pong" }));
//     return;
//   }

//   response.statusCode = 404;
//   response.setHeader("Content-Type", "application/json");
//   response.end(JSON.stringify({ error: "Not Found" }));
// });

// server.listen(3000, () => console.log("http://localhost:3000"));

// ------------ con express

// Solo para el profesor, para evitar problemas de DNS en la conexión a MongoDB Atlas
import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import productsRouter from "./routes/products.router.js";
import categoriesRouter from "./routes/categories.router.js";
import authRouter from "./routes/auth.router.js";
import pingRouter from "./routes/ping.router.js";
import cartRouter from "./routes/cart.router.js";
import favoriteRouter from "./routes/favorite.router.js"
// import authMiddleware  from "./middlewares/auth.middleware.js";




const app = express();

// app.use(cors({
//   origin: "http://127.0.0.1:5500"
// }));

app.use(cors());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.log(error));

app.use(express.json());

app.use("/products", productsRouter);
app.use("/categories", categoriesRouter);
app.use("/auth", authRouter);
app.use("/cart",cartRouter);
app.use("/favorites", favoriteRouter)
app.use(pingRouter);



export default app;