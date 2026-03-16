import { GoogleLogin } from "@react-oauth/google";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // 🟢 GOOGLE LOGIN HANDLER (HARDENED)
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      if (!credentialResponse?.credential) {
        console.error("❌ No Google credential received");
        alert("Google credential missing");
        return;
      }

      setGoogleLoading(true);
      console.log("🔵 Sending Google token to backend...");

      const res = await api.post("/auth/google", {
        token: credentialResponse.credential,
      });

      console.log("✅ Google backend response:", res.data);

      const { token, user } = res.data;

      // save auth
      login(user, token);

      // role redirect
      if (user.role === "user") navigate("/user");
      else if (user.role === "expert") navigate("/expert");
      else if (user.role === "admin") navigate("/admin");
    } catch (error) {
      // 🔴 FULL DIAGNOSTIC LOGS
      console.error("❌ Google login error FULL:", error);
      console.error("❌ Response:", error?.response);
      console.error("❌ Message:", error?.message);

      alert(
        error?.response?.data?.message ||
          error?.message ||
          "Google login failed"
      );
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      const { token, user } = res.data;

      login(user, token);

      if (user.role === "user") navigate("/user");
      else if (user.role === "expert") navigate("/expert");
      else if (user.role === "admin") navigate("/admin");
    } catch (error) {
      console.error("Login error:", error);
      console.error("Error response:", error.response);
      alert(
        error.response?.data?.message ||
          "Login failed - check console for details"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 px-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          E-SAARTHI
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Login to your account
        </p>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-lg font-semibold transition ${
              loading
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* 🟢 GOOGLE BUTTON */}
        <div className="mt-6 flex justify-center">
          {googleLoading ? (
            <p className="text-sm text-gray-500">
              Verifying Google login...
            </p>
          ) : (
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => {
                console.error("❌ Google popup failed");
                alert("Google popup failed");
              }}
            />
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
