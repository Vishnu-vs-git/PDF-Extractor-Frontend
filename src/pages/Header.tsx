import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../store/store";
import { logout } from "../slice/userSlice";
import { authService } from "../services/authServices";

export default function Header() {
  const navigate = useNavigate();
  const user = useSelector((state:RootState) => state.auth.user);
  const dispatch = useDispatch()



  const handleLogout = async () => {
    dispatch(logout())
    await authService.logout();
    navigate("/login");
  };

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background:
          "linear-gradient(135deg, rgba(6,6,16,0.92) 0%, rgba(10,10,28,0.88) 50%, rgba(4,4,12,0.95) 100%)",
        backdropFilter: "blur(24px) saturate(180%)",
        WebkitBackdropFilter: "blur(24px) saturate(180%)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        boxShadow:
          "0 1px 0 rgba(255,255,255,0.04), 0 4px 32px rgba(0,0,0,0.5)",
      }}
    >
      {/* Subtle top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.6) 30%, rgba(168,85,247,0.4) 60%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between"
        style={{ height: "64px" }}
      >

        {/* LOGO */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-3 cursor-pointer group"
        >
          {/* Icon mark */}
          <div
            className="relative w-9 h-9 flex items-center justify-center rounded-lg overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #6366f1 0%, #8b5cf6 60%, #a855f7 100%)",
              boxShadow:
                "0 0 0 1px rgba(139,92,246,0.3), 0 4px 16px rgba(99,102,241,0.35)",
              transition: "box-shadow 0.25s ease, transform 0.2s ease",
            }}
          >
            {/* Inner shine */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 60%)",
              }}
            />
            <span
              className="relative text-white font-bold text-sm tracking-widest"
              style={{ fontFamily: "'SF Mono', 'Fira Code', monospace" }}
            >
              EX
            </span>
          </div>

          {/* Wordmark */}
          <div className="flex flex-col leading-none">
            <span
              className="text-white font-semibold tracking-tight"
              style={{
                fontSize: "17px",
                fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
                letterSpacing: "-0.02em",
                transition: "color 0.2s ease",
              }}
            >
              Extracto
            </span>
            <span
              style={{
                fontSize: "9.5px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(139,92,246,0.7)",
                fontFamily: "'SF Mono', monospace",
                fontWeight: 500,
              }}
            >
              Data Platform
            </span>
          </div>
        </div>

        {/* ACTIONS */}
 <div className="flex items-center gap-3">

  {user ? (
    <>
      {/* 👤 USER NAME */}
      <div
        className="px-4 py-2 rounded-lg text-sm"
        style={{
          background: "rgba(99,102,241,0.1)",
          border: "1px solid rgba(99,102,241,0.2)",
          color: "rgba(199,210,254,0.9)",
          fontWeight: 500,
        }}
      >
       <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold">
  {user.name.charAt(0).toUpperCase()}
</div>
      </div>

      {/* 🚪 LOGOUT */}
      <button
        onClick={handleLogout

        }
        className="px-4 py-2 text-sm rounded-lg"
        style={{
          background: "rgba(239,68,68,0.1)",
          border: "1px solid rgba(239,68,68,0.2)",
          color: "rgba(252,165,165,0.9)",
          transition: "all 0.2s ease",
        }}
      >
        Logout
      </button>
    </>
  ) : (
    <>
      {/* 🔐 LOGIN */}
      <button
        onClick={() => navigate("/login")}
        className="px-5 py-2 text-sm rounded-lg"
        style={{
          color: "rgba(200,200,220,0.75)",
        }}
      >
        Sign in
      </button>

      {/* 🚀 SIGNUP */}
      <button
        onClick={() => navigate("/signup")}
        className="px-5 py-2 rounded-lg text-sm font-semibold text-white"
        style={{
          background:
            "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #9333ea 100%)",
        }}
      >
        Get Started →
      </button>
    </>
  )}

</div>
      </div>
    </header>
  );
}