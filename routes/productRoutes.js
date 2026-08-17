const express = require("express");

const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const router = express.Router();

// POST /api/v1/products
router.post("/", createProduct);

// GET /api/v1/products
router.get("/", getProducts);

// GET /api/v1/products/:id
router.get("/:id", getProduct);

// PATCH /api/v1/products/:id
router.patch("/:id", updateProduct);

// DELETE /api/v1/products/:id
router.delete("/:id", deleteProduct);

module.exports = router;
