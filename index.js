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

dotenv.config();
await import("./config/firebase.js");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.get("/", healthController);

app.use("/api/products", productsRouter);
app.use("/products", productsRouter);
app.use("/auth", authRouter);

app.use(notFoundController);

app.listen(PORT, () => {

  console.log(`Servidor escuchando en el puerto ${PORT}`);

});
