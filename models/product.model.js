import { db } from "../config/firebase.js";

const COLLECTION = "products";

const createAppError = (message, statusCode = 500) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const getCollection = () => {
  if (!db) {
    throw createAppError("Firebase no se inicializó correctamente");
  }

  return db.collection(COLLECTION);
};

export const getAll = async () => {
  const snapshot = await getCollection().get();

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const getById = async (id) => {
  const document = await getCollection().doc(String(id)).get();

  if (!document.exists) {
    throw createAppError("Producto no encontrado", 404);
  }

  return {
    id: document.id,
    ...document.data()
  };
};

export const create = async (product) => {
  const collection = getCollection();
  const document = collection.doc();

  await document.set(product);

  return {
    id: document.id,
    ...product
  };
};

export const deleteById = async (id) => {
  const documentRef = getCollection().doc(String(id));
  const document = await documentRef.get();

  if (!document.exists) {
    throw createAppError("Producto no encontrado", 404);
  }

  const deletedProduct = {
    id: document.id,
    ...document.data()
  };

  await documentRef.delete();

  return deletedProduct;
};
