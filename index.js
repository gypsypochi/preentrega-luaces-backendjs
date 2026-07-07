import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import productsRouter from "./routes/products.routes.js";
import authRouter from "./routes/auth.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {

  res.json({
    status: "ok",
    message: "Servidor funcionando"
  });

});

app.use("/api/products", productsRouter);
app.use("/products", productsRouter);
app.use("/auth", authRouter);

app.use((req, res) => {

  res.status(404).json({
    error: "Ruta no encontrada"
  });

});

app.listen(PORT, () => {

  console.log(`Servidor escuchando en el puerto ${PORT}`);

});
