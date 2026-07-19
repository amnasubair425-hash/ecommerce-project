const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getAllProducts,
  getAllOrders,
  updateOrderStatus,
  getDashboardStats,
  getRevenue,
} = require("../controllers/adminController");

const { protect } = require("../middleware/auth");
const { admin } = require("../middleware/admin");

// Dashboard
router.get("/dashboard", protect, admin, getDashboardStats);

// Users
router.get("/users", protect, admin, getAllUsers);

// Products
router.get("/products", protect, admin, getAllProducts);

// Orders
router.get("/orders", protect, admin, getAllOrders);

// Update Order Status
router.put("/orders/:id", protect, admin, updateOrderStatus);

// Revenue
router.get("/revenue", protect, admin, getRevenue);

module.exports = router;