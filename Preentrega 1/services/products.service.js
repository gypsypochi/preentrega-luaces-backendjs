import { BASE_URL } from "../config/api.js";


// GET todos los productos
export const getAllProducts = async () => {

  try {

    const response = await fetch(`${BASE_URL}/products`);

    const products = await response.json();

    console.log("\nLista de productos:\n");

    console.log(products);

  } catch (error) {

    console.error("Error al obtener productos:");
    console.error(error.message);

  }

};


// GET producto por ID
export const getProductById = async (id) => {

  try {

    const response = await fetch(`${BASE_URL}/products/${id}`);

    const product = await response.json();

    console.log("\nProducto encontrado:\n");

    console.log(product);

  } catch (error) {

    console.error("Error al obtener el producto:");
    console.error(error.message);

  }

};

export const createProduct = async (title, price, category) => {

  try {

    const newProduct = {
      title,
      price: Number(price),
      category
    };

    const response = await fetch(`${BASE_URL}/products`, {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(newProduct)

    });

    const createdProduct = await response.json();

    console.log("\nProducto creado correctamente:\n");

    console.log(createdProduct);

  } catch (error) {

    console.error("Error al crear producto:");
    console.error(error.message);

  }

};

export const deleteProduct = async (id) => {

  try {

    const response = await fetch(`${BASE_URL}/products/${id}`, {

      method: "DELETE"

    });

    const deletedProduct = await response.json();

    console.log("\nProducto eliminado correctamente:\n");

    console.log(deletedProduct);

  } catch (error) {

    console.error("Error al eliminar producto:");
    console.error(error.message);

  }

};