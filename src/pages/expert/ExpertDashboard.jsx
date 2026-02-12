import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ExpertDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppointments = async () => {
      const res = await api.get(
        `/appointments/expert/${user._id}`
      );
      setAppointments(res.data);
    };
    fetchAppointments();
  }, [user]);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        Expert Dashboard
      </h1>

      {appointments.length === 0 ? (
        <p>No appointments yet</p>
      ) : (
        appointments.map((a) => (
          <div
            key={a._id}
            className="border p-4 rounded mb-3"
          >
            <p>
              <strong>User:</strong> {a.userId.name}
            </p>
            <p>
              <strong>Date:</strong> {a.date}
            </p>
            <p>
              <strong>Time:</strong> {a.time}
            </p>

            {a.roomId && (
              <button
                onClick={() =>
                  navigate(`/video/${a.roomId}`)
                }
                className="mt-2 bg-indigo-600 text-white px-3 py-1 rounded"
              >
                Join Video Call
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}
