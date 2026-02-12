import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function PaymentPage() {
  const navigate = useNavigate();

  const handlePayment = async () => {
    try {
      const appointmentId =
        localStorage.getItem("appointmentId");

      const res = await api.put(
        `/appointments/pay/${appointmentId}`
      );

      alert("Payment successful");
      navigate(`/video/${res.data.appointment.roomId}`);
    } catch (error) {
      alert("Payment failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
        <h1 className="text-xl font-bold mb-4">
          Payment
        </h1>

        <p className="mb-4 text-gray-600">
          Complete payment to start consultation
        </p>

        <button
          onClick={handlePayment}
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          Pay & Join Video Call
        </button>
      </div>
    </div>
  );
}
