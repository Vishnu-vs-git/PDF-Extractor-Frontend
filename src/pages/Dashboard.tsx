// Dashboard.tsx
// import { useNavigate } from "react-router-dom";
// import { authService } from "../services/authServices";
import UploadPage from "./UploadPDF";

export default function Dashboard() {
  // const navigate = useNavigate();

  // const handleLogout = async () => {
  //   await authService.logout();
  //   navigate("/login");
  // };

  return (
    <div
      className="min-h-screen text-white relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #03030a 0%, #070714 40%, #05050f 100%)",
        fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
      }}
    >
      {/* ── Ambient background orbs ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute rounded-full"
          style={{
            width: 600,
            height: 600,
            top: -200,
            left: -150,
            background:
              "radial-gradient(circle, rgba(79,70,229,0.12) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 500,
            height: 500,
            bottom: -100,
            right: -100,
            background:
              "radial-gradient(circle, rgba(139,92,246,0.10) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* ── Top bar ── */}
      <div
        className="relative z-10 flex items-center justify-between px-8 py-5"
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          background: "rgba(5,5,20,0.6)",
          backdropFilter: "blur(20px)",
        }}
      >
        {/* Left — Title block */}
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-3">
            {/* Status dot */}
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{
                background: "#22d3ee",
                boxShadow: "0 0 8px rgba(34,211,238,0.8)",
              }}
            />
            <h1
              className="font-bold tracking-tight"
              style={{
                fontSize: "22px",
                letterSpacing: "-0.03em",
                background:
                  "linear-gradient(90deg, #e2e8f0 30%, rgba(148,163,184,0.7) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Workspace
            </h1>
          </div>
          <span
            style={{
              fontSize: "11px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "rgba(99,102,241,0.65)",
              fontFamily: "'SF Mono', 'Fira Code', monospace",
              paddingLeft: "20px",
            }}
          >
            Extracto · Dashboard
          </span>
        </div>

        {/* Right — Logout */}
        {/* <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
          style={{
            color: "rgba(248,113,113,0.85)",
            background: "rgba(239,68,68,0.07)",
            border: "1px solid rgba(239,68,68,0.15)",
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: "0.01em",
            transition: "all 0.2s ease",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(239,68,68,0.14)";
            e.currentTarget.style.borderColor = "rgba(239,68,68,0.3)";
            e.currentTarget.style.color = "rgba(252,165,165,1)";
            e.currentTarget.style.boxShadow = "0 0 16px rgba(239,68,68,0.12)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(239,68,68,0.07)";
            e.currentTarget.style.borderColor = "rgba(239,68,68,0.15)";
            e.currentTarget.style.color = "rgba(248,113,113,0.85)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Sign Out
        </button> */}
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 px-8 py-8 max-w-6xl mx-auto">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="h-px flex-1"
            style={{
              background:
                "linear-gradient(90deg, rgba(99,102,241,0.4) 0%, transparent 100%)",
            }}
          />
          <span
            style={{
              fontSize: "10px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(99,102,241,0.55)",
              fontFamily: "'SF Mono', monospace",
            }}
          >
            Upload Zone
          </span>
          <div
            className="h-px flex-1"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.4) 100%)",
            }}
          />
        </div>

        {/* Upload card */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background:
              "linear-gradient(145deg, rgba(15,15,35,0.9) 0%, rgba(10,10,28,0.95) 100%)",
            border: "1px solid rgba(255,255,255,0.07)",
            boxShadow:
              "0 0 0 1px rgba(99,102,241,0.08), 0 24px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
        >
          {/* Card top accent */}
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.5) 40%, rgba(139,92,246,0.3) 70%, transparent 100%)",
            }}
          />

          <div className="p-6">
            <UploadPage />
          </div>
        </div>

      </div>
    </div>
  );
}