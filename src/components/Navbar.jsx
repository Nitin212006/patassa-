import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between">
      
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold text-indigo-600 tracking-wide"
      >
        E-SAARTHI
      </Link>

      {/* Links */}
      <div className="flex items-center gap-4">
        <Link
          to="/"
          className="text-gray-600 font-medium hover:text-indigo-600 transition"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
        >
          Register
        </Link>
      </div>
    </nav>
  );
}
