import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [role, setRole] = useState("user");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-2xl">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Create Account
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Join E-SAARTHI today
        </p>

        {/* Role Selection */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            type="button"
            onClick={() => setRole("user")}
            className={`px-4 py-2 rounded-lg font-medium ${
              role === "user"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            User
          </button>
          <button
            type="button"
            onClick={() => setRole("expert")}
            className={`px-4 py-2 rounded-lg font-medium ${
              role === "expert"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Expert
          </button>
        </div>

        {/* Form */}
        <form className="space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          {/* Expert-only fields */}
          {role === "expert" && (
            <>
              <select className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
                <option value="">Select Expertise</option>
                <option>Doctor</option>
                <option>Teacher</option>
                <option>Financial Advisor</option>
                <option>Legal Advisor</option>
                <option>Other</option>
              </select>

              <input
                type="file"
                multiple
                className="w-full border rounded-lg p-2"
              />

              <p className="text-xs text-gray-500">
                Upload certificates for manual verification
              </p>
            </>
          )}

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Register
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link to="/" className="text-indigo-600 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
