import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function BookAppointment() {
  const navigate = useNavigate();
  const [experts, setExperts] = useState([]);
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // Fetch approved experts
  useEffect(() => {
    const fetchExperts = async () => {
      const res = await api.get("/admin/experts");
      const approvedExperts = res.data.filter(
        (e) => e.verificationStatus === "approved"
      );
      setExperts(approvedExperts);
    };
    fetchExperts();
  }, []);

  const handleBooking = async () => {
    if (!selectedExpert) {
      alert("Please select an expert");
      return;
    }

    try {
      const res = await api.post("/appointments", {
        expertId: selectedExpert._id,
        date,
        time,
      });

      localStorage.setItem(
        "appointmentId",
        res.data.appointment._id
      );

      alert("Appointment created. Proceed to payment.");
      navigate("/payment");
    } catch (error) {
      alert("Booking failed");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        Book Appointment
      </h1>

      {/* Expert List */}
      <div className="space-y-3 mb-4">
        {experts.map((expert) => (
          <div
            key={expert._id}
            onClick={() => setSelectedExpert(expert)}
            className={`p-4 border rounded cursor-pointer ${
              selectedExpert?._id === expert._id
                ? "border-indigo-600 bg-indigo-50"
                : ""
            }`}
          >
            <p className="font-semibold">
              {expert.userId.name}
            </p>
            <p className="text-sm text-gray-500">
              {expert.category} | ₹{expert.consultationFee}
            </p>
          </div>
        ))}
      </div>

      {/* Date & Time */}
      <input
        type="date"
        className="border p-2 w-full mb-2"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="time"
        className="border p-2 w-full mb-4"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button
        onClick={handleBooking}
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        Book & Pay
      </button>
    </div>
  );
}
