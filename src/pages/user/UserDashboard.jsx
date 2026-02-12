import ExpertCard from "../../components/ExpertCard";

export default function UserDashboard() {
  // Dummy experts (backend later)
  const experts = [
    {
      id: 1,
      name: "Dr. Rahul Sharma",
      category: "Doctor",
      fee: 300,
      rating: 4.5,
    },
    {
      id: 2,
      name: "Anita Verma",
      category: "Teacher",
      fee: 200,
      rating: 4.2,
    },
    {
      id: 3,
      name: "Suresh Mehta",
      category: "Financial Advisor",
      fee: 400,
      rating: 4.8,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Available Experts
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {experts.map((expert) => (
          <ExpertCard key={expert.id} expert={expert} />
        ))}
      </div>
    </div>
  );
}
