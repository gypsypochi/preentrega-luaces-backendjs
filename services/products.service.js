import {
  create,
  deleteById,
  getAll,
  getById
} from "../models/product.model.js";


export const getAllProducts = async (options = {}) => {

  const { log = true } = options;
  const fallbackMessage = "Error al obtener productos:";

  try {

    const products = await getAll();

    if (log) {

      console.log("\nLista de productos:\n");

      console.log(products);

    }

    return products;

  } catch (error) {

    if (log) {

      console.error(fallbackMessage);
      console.error(error.message);

    }

    if (options.throwOnError) {
      throw error;
    }

    return null;

  }

};

export const getProductById = async (id, options = {}) => {

  const { log = true } = options;
  const fallbackMessage = "Error al obtener el producto:";

  try {

    const product = await getById(id);

    if (log) {

      console.log("\nProducto encontrado:\n");

      console.log(product);

    }

    return product;

  } catch (error) {

    if (log) {

      console.error(fallbackMessage);
      console.error(error.message);

    }

    if (options.throwOnError) {
      throw error;
    }

    return null;

  }

};

export const createProduct = async (title, price, category, options = {}) => {

  const { log = true } = options;
  const fallbackMessage = "Error al crear producto:";

  try {

    const newProduct = {
      title,
      price: Number(price),
      category
    };

    const createdProduct = await create(newProduct);

    if (log) {

      console.log("\nProducto creado correctamente:\n");

      console.log(createdProduct);

    }

    return createdProduct;

  } catch (error) {

    if (log) {

      console.error(fallbackMessage);
      console.error(error.message);

    }

    if (options.throwOnError) {
      throw error;
    }

    return null;

  }

};

export const deleteProduct = async (id, options = {}) => {

  const { log = true } = options;
  const fallbackMessage = "Error al eliminar producto:";

  try {

    const deletedProduct = await deleteById(id);

    if (log) {

      console.log("\nProducto eliminado correctamente:\n");

      console.log(deletedProduct);

    }

    return deletedProduct;

  } catch (error) {

    if (log) {

      console.error(fallbackMessage);
      console.error(error.message);

    }

    if (options.throwOnError) {
      throw error;
    }

    return null;

  }

};
