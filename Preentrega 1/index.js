import { parseArguments } from "./utils/parser.js";

import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct
} from "./services/products.service.js";

const command = parseArguments();

const {
  method,
  endpoint,
  params
} = command;


// Función ayuda
const showHelp = () => {

  console.log(`
==============================
 COMANDOS DISPONIBLES
==============================

GET todos los productos:
npm run start GET products

GET producto por ID:
npm run start GET products/3

POST crear producto:
npm run start POST products T-Shirt 300 remeras

DELETE eliminar producto:
npm run start DELETE products/7

==============================
`);

};


// Validación básica
if (!method || !endpoint) {

  console.log("Faltan argumentos.");

  showHelp();

}


// GET todos los productos
else if (
  method === "GET" &&
  endpoint === "products"
) {

  await getAllProducts();

}


// GET producto por ID
else if (
  method === "GET" &&
  endpoint.startsWith("products/")
) {

  const id = endpoint.split("/")[1];

  if (!id) {

    console.log("Debe ingresar un ID válido.");

  } else {

    await getProductById(id);

  }

}


// POST crear producto
else if (
  method === "POST" &&
  endpoint === "products"
) {

  const [title, price, category] = params;

  if (!title || !price || !category) {

    console.log("Faltan parámetros para crear el producto.");

    console.log(`
Ejemplo:
npm run start POST products T-Shirt 300 remeras
`);

  } else {

    await createProduct(title, price, category);

  }

}


// DELETE producto
else if (
  method === "DELETE" &&
  endpoint.startsWith("products/")
) {

  const id = endpoint.split("/")[1];

  if (!id) {

    console.log("Debe ingresar un ID válido.");

  } else {

    await deleteProduct(id);

  }

}


// Comando inválido
else {

  console.log("Comando no reconocido.");

  showHelp();

}