const Expert = require("../models/Expert");

// ================= GET ALL EXPERTS =================
exports.getAllExperts = async (req, res) => {
  try {
    const experts = await Expert.find().populate(
      "userId",
      "name email role"
    );

    res.status(200).json(experts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= APPROVE / REJECT EXPERT =================
exports.updateExpertStatus = async (req, res) => {
  try {
    const { status } = req.body; // approved | rejected
    const expertId = req.params.id;

    const expert = await Expert.findById(expertId);

    if (!expert) {
      return res.status(404).json({ message: "Expert not found" });
    }

    expert.verificationStatus = status;
    await expert.save();

    res.status(200).json({
      message: `Expert ${status} successfully`,
      expert,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
