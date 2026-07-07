import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import productsRouter from "./routes/products.routes.js";
import authRouter from "./routes/auth.routes.js";
import {
  healthController,
  notFoundController
} from "./controllers/app.controller.js";
import { authMiddleware } from "./middleware/auth.middleware.js";

dotenv.config();
await import("./config/firebase.js");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.get("/", healthController);

app.use("/api/products", authMiddleware, productsRouter);
app.use("/auth", authRouter);

app.use(notFoundController);

app.listen(PORT, () => {

  console.log(`Servidor escuchando en el puerto ${PORT}`);

});
