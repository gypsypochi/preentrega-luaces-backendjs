import { Router } from "express";

import {
  getProductsController,
  getProductByIdController,
  createProductController,
  deleteProductController
} from "../controllers/products.controller.js";

const router = Router();

router.get("/", getProductsController);
router.get("/:id", getProductByIdController);
router.post("/create", createProductController);
router.post("/", createProductController);
router.delete("/:id", deleteProductController);

export default router;
