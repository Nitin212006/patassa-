import { BrowserRouter, Routes, Route } from "react-router-dom";

// ================= AUTH PAGES =================
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// ================= DASHBOARDS =================
import UserDashboard from "./pages/user/UserDashboard";
import ExpertDashboard from "./pages/expert/ExpertDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

// ================= USER FLOW =================
import BookAppointment from "./pages/user/BookAppointment";
import PaymentPage from "./pages/user/PaymentPage";

// ================= VIDEO =================
import VideoRoom from "./pages/VideoRoom";

// ================= COMPONENTS =================
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      {/* Global Navbar */}
      <Navbar />

      <Routes>
        {/* ========= PUBLIC ROUTES ========= */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ========= USER ROUTES ========= */}
        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/book"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <BookAppointment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <PaymentPage />
            </ProtectedRoute>
          }
        />

        {/* ========= EXPERT ROUTES ========= */}
        <Route
          path="/expert"
          element={
            <ProtectedRoute allowedRoles={["expert"]}>
              <ExpertDashboard />
            </ProtectedRoute>
          }
        />

        {/* ========= ADMIN ROUTES ========= */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* ========= VIDEO CONSULTATION ========= */}
        <Route
          path="/video/:roomId"
          element={
            <ProtectedRoute allowedRoles={["user", "expert"]}>
              <VideoRoom />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
