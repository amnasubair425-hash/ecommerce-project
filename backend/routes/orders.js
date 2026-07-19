const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/orderController");

const { protect, admin } = require("../middleware/auth");

// Create Order
router.post("/", protect, createOrder);

// Logged In User Orders
router.get("/myorders", protect, getMyOrders);

// Get All Orders (Admin)
router.get("/", protect, admin, getAllOrders);

// Get Order By ID
router.get("/:id", protect, getOrderById);

// Update Order Status
router.put("/:id", protect, admin, updateOrderStatus);

// Delete Order
router.delete("/:id", protect, admin, deleteOrder);

module.exports = router;