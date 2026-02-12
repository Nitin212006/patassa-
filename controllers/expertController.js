const Expert = require("../models/Expert");

// ================= REGISTER EXPERT =================
exports.registerExpert = async (req, res) => {
  try {
    const { category, experience, consultationFee } = req.body;

    const certificates = req.files.map((file) => file.path);

    const expert = await Expert.create({
      userId: req.user._id,
      category,
      experience,
      consultationFee,
      certificates,
    });

    res.status(201).json({
      message: "Expert registered, pending admin approval",
      expert,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
