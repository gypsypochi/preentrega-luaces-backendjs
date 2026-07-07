import { BASE_URL } from "../config/api.js";


// GET todos los productos
export const getAllProducts = async (options = {}) => {

  const { log = true } = options;

  try {

    const response = await fetch(`${BASE_URL}/products`);

    const products = await response.json();

    if (log) {

      console.log("\nLista de productos:\n");

      console.log(products);

    }

    return products;

  } catch (error) {

    if (log) {

      console.error("Error al obtener productos:");
      console.error(error.message);

    }

    return null;

  }

};


// GET producto por ID
export const getProductById = async (id, options = {}) => {

  const { log = true } = options;

  try {

    const response = await fetch(`${BASE_URL}/products/${id}`);

    const product = await response.json();

    if (log) {

      console.log("\nProducto encontrado:\n");

      console.log(product);

    }

    return product;

  } catch (error) {

    if (log) {

      console.error("Error al obtener el producto:");
      console.error(error.message);

    }

    return null;

  }

};

export const createProduct = async (title, price, category, options = {}) => {

  const { log = true } = options;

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

    if (log) {

      console.log("\nProducto creado correctamente:\n");

      console.log(createdProduct);

    }

    return createdProduct;

  } catch (error) {

    if (log) {

      console.error("Error al crear producto:");
      console.error(error.message);

    }

    return null;

  }

};

export const deleteProduct = async (id, options = {}) => {

  const { log = true } = options;

  try {

    const response = await fetch(`${BASE_URL}/products/${id}`, {

      method: "DELETE"

    });

    const deletedProduct = await response.json();

    if (log) {

      console.log("\nProducto eliminado correctamente:\n");

      console.log(deletedProduct);

    }

    return deletedProduct;

  } catch (error) {

    if (log) {

      console.error("Error al eliminar producto:");
      console.error(error.message);

    }

    return null;

  }

};
