const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");
const {
  createAppointment,
  getUserAppointments,
  getExpertAppointments,
  confirmPayment,
} = require("../controllers/appointmentController");

// User creates appointment
router.post(
  "/",
  protect,
  authorize("user"),
  createAppointment
);

// User views own appointments
router.get(
  "/user",
  protect,
  authorize("user"),
  getUserAppointments
);

// Expert views appointments
router.get(
  "/expert/:expertId",
  protect,
  authorize("expert"),
  getExpertAppointments
);

// Confirm payment (mock)
router.put(
  "/pay/:id",
  protect,
  authorize("user"),
  confirmPayment
);

module.exports = router;
