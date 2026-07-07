import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct
} from "../services/products.service.js";

export const getProductsController = async (req, res) => {

  try {
    const products = await getAllProducts({ log: false, throwOnError: true });

    return res.json(products);

  } catch (error) {

    return res.status(error.statusCode || 500).json({
      error: error.message || "No se pudieron obtener los productos"
    });

  }

};

export const getProductByIdController = async (req, res) => {

  const { id } = req.params;

  try {
    const product = await getProductById(id, { log: false, throwOnError: true });

    return res.json(product);

  } catch (error) {
    return res.status(error.statusCode || 500).json({
      error: error.message || "No se pudo obtener el producto"
    });
  }

};

export const createProductController = async (req, res) => {

  const {
    title,
    price,
    category
  } = req.body || {};

  if (!title || price === undefined || !category) {
    return res.status(400).json({
      error: "Faltan datos obligatorios para crear el producto"
    });
  }

  try {
    const product = await createProduct(title, price, category, { log: false, throwOnError: true });

    return res.status(201).json(product);

  } catch (error) {
    return res.status(error.statusCode || 500).json({
      error: error.message || "No se pudo crear el producto"
    });
  }

};

export const deleteProductController = async (req, res) => {

  const { id } = req.params;

  try {
    const product = await deleteProduct(id, { log: false, throwOnError: true });

    return res.json(product);

  } catch (error) {
    return res.status(error.statusCode || 500).json({
      error: error.message || "No se pudo eliminar el producto"
    });
  }

};
