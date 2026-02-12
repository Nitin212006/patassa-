const Appointment = require("../models/Appointment");

// ================= CREATE APPOINTMENT =================
exports.createAppointment = async (req, res) => {
  try {
    const { expertId, date, time } = req.body;

    const appointment = await Appointment.create({
      userId: req.user._id,
      expertId,
      date,
      time,
    });

    res.status(201).json({
      message: "Appointment created, pending payment",
      appointment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= USER APPOINTMENTS =================
exports.getUserAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      userId: req.user._id,
    }).populate("expertId");

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= EXPERT APPOINTMENTS =================
exports.getExpertAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      expertId: req.params.expertId,
    }).populate("userId", "name email");

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= CONFIRM PAYMENT =================
exports.confirmPayment = async (req, res) => {
  try {
    const appointmentId = req.params.id;

    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    appointment.status = "paid";
    appointment.roomId = `ESARTHI-${appointment._id}`;
    await appointment.save();

    res.status(200).json({
      message: "Payment confirmed, video room generated",
      appointment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
