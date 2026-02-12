import { useNavigate } from "react-router-dom";

export default function ExpertCard({ expert }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      
      <h2 className="text-xl font-semibold text-gray-800">
        {expert.name}
      </h2>

      <p className="text-gray-500 mt-1">
        {expert.category}
      </p>

      <div className="flex justify-between items-center mt-4">
        <span className="text-indigo-600 font-semibold">
          ₹{expert.fee}
        </span>
        <span className="text-sm text-gray-500">
          ⭐ {expert.rating}
        </span>
      </div>

      <button
        onClick={() => navigate("/book")}
        className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
      >
        Book Appointment
      </button>
    </div>
  );
}
