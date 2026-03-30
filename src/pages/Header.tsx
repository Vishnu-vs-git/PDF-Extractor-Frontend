import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 
    bg-gradient-to-br from-gray-950/80 via-slate-950/80 to-black/80">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-10 h-10 flex items-center justify-center rounded-xl 
            bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 
            text-white font-bold shadow-lg shadow-blue-500/30">
            E
          </div>

          <span className="text-xl font-semibold text-white tracking-tight">
            Extracto
          </span>
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-4">

          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 text-sm text-gray-300 hover:text-white transition"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="px-5 py-2 rounded-xl text-sm font-semibold text-white 
            bg-gradient-to-r from-blue-500 to-indigo-600
            shadow-lg shadow-indigo-500/30
            hover:scale-[1.03] transition"
          >
            Get Started
          </button>

        </div>
      </div>
    </header>
  );
}