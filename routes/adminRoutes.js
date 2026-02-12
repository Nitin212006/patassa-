const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");
const {
  getAllExperts,
  updateExpertStatus,
} = require("../controllers/adminController");

// Admin: view all experts
router.get(
  "/experts",
  protect,
  authorize("admin"),
  getAllExperts
);

// Admin: approve / reject expert
router.put(
  "/experts/:id",
  protect,
  authorize("admin"),
  updateExpertStatus
);

module.exports = router;
