import { useState } from "react";

export default function AdminDashboard() {
  const [selectedExpert, setSelectedExpert] = useState(null);

  // Mock expert data (backend later)
  const [experts, setExperts] = useState([
    {
      id: 1,
      name: "Dr. Rahul Sharma",
      email: "rahul@gmail.com",
      category: "Doctor",
      experience: "5 years",
      status: "Pending",
      documents: ["MBBS_Certificate.pdf", "Medical_License.jpg"],
    },
    {
      id: 2,
      name: "Anita Verma",
      email: "anita@gmail.com",
      category: "Teacher",
      experience: "3 years",
      status: "Pending",
      documents: ["BEd_Certificate.pdf"],
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setExperts((prev) =>
      prev.map((expert) =>
        expert.id === id ? { ...expert, status: newStatus } : expert
      )
    );
    setSelectedExpert(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Expert List */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">
          Expert Verification Requests
        </h2>

        <div className="space-y-4">
          {experts.map((expert) => (
            <div
              key={expert.id}
              className="flex justify-between items-center border p-4 rounded-lg"
            >
              <div>
                <p className="font-semibold">{expert.name}</p>
                <p className="text-sm text-gray-500">{expert.category}</p>
                <p className="text-sm">
                  Status:{" "}
                  <span className="font-semibold text-yellow-600">
                    {expert.status}
                  </span>
                </p>
              </div>

              <button
                onClick={() => setSelectedExpert(expert)}
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
              >
                View Profile
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {selectedExpert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4">
              Expert Profile
            </h2>

            <p><strong>Name:</strong> {selectedExpert.name}</p>
            <p><strong>Email:</strong> {selectedExpert.email}</p>
            <p><strong>Category:</strong> {selectedExpert.category}</p>
            <p><strong>Experience:</strong> {selectedExpert.experience}</p>

            {/* Documents */}
            <div className="mt-4">
              <h3 className="font-semibold mb-2">
                Uploaded Documents
              </h3>
              <ul className="list-disc list-inside text-indigo-600">
                {selectedExpert.documents.map((doc, index) => (
                  <li key={index}>
                    <button
                      className="hover:underline"
                      onClick={() =>
                        alert("Document viewer will be added with backend")
                      }
                    >
                      {doc}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() =>
                  updateStatus(selectedExpert.id, "Rejected")
                }
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Reject
              </button>

              <button
                onClick={() =>
                  updateStatus(selectedExpert.id, "Approved")
                }
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Approve
              </button>

              <button
                onClick={() => setSelectedExpert(null)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
