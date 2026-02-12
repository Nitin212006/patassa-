const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const { registerExpert } = require("../controllers/expertController");

// Expert registration (only experts)
router.post(
  "/register",
  protect,
  authorize("expert"),
  upload.array("certificates", 5),
  registerExpert
);

module.exports = router;
