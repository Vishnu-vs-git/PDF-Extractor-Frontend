// Dashboard.tsx
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authServices";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await authService.logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-950 to-black text-white p-6">
      <h1 className="text-3xl font-bold">Dashboard 🚀</h1>

      <button
        onClick={handleLogout}
        className="mt-4 px-4 py-2 bg-red-500 rounded-lg"
      >
        Logout
      </button>
    </div>
  );
}