const express = require("express");
const router = express.Router();

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const { protect, admin } = require("../middleware/auth");

// Get All Products
router.get("/", getProducts);

// Get Single Product
router.get("/:id", getProductById);

// Add Product
router.post("/", protect, createProduct);

// Update Product
router.put("/:id", protect, updateProduct);

// Delete Product
router.delete("/:id", protect, deleteProduct);

module.exports = router;