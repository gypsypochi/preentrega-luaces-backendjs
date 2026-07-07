import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct
} from "../services/products.service.js";

export const getProductsController = async (req, res) => {

  const products = await getAllProducts({ log: false });

  if (!products) {

    return res.status(500).json({
      error: "No se pudieron obtener los productos"
    });

  }

  return res.json(products);

};

export const getProductByIdController = async (req, res) => {

  const { id } = req.params;

  const product = await getProductById(id, { log: false });

  if (!product) {

    return res.status(500).json({
      error: "No se pudo obtener el producto"
    });

  }

  return res.json(product);

};

export const createProductController = async (req, res) => {

  const {
    title,
    price,
    category
  } = req.body || {};

  const product = await createProduct(title, price, category, { log: false });

  if (!product) {

    return res.status(500).json({
      error: "No se pudo crear el producto"
    });

  }

  return res.status(201).json(product);

};

export const deleteProductController = async (req, res) => {

  const { id } = req.params;

  const product = await deleteProduct(id, { log: false });

  if (!product) {

    return res.status(500).json({
      error: "No se pudo eliminar el producto"
    });

  }

  return res.json(product);

};
