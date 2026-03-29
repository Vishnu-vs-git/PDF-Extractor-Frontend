import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-20 text-center">

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Extract PDF Pages <br />
          <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
            Smarter with Extracto
          </span>
        </h1>

        <p className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto">
          Upload your PDF, pick the pages you need, and download a new file instantly.
          Fast, secure, and beautifully simple.
        </p>

        {/* CTA */}
        <div className="mt-10 flex justify-center gap-4 flex-wrap">

          <button
            onClick={() => navigate("/signup")}
            className="px-7 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg hover:scale-105 transition"
          >
            Get Started 🚀
          </button>

          <button
            onClick={() => navigate("/login")}
            className="px-7 py-3 rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-800 transition"
          >
            Login
          </button>

        </div>

        {/* Glow Effect */}
        <div className="mt-16 w-full h-40 bg-blue-500/20 blur-3xl rounded-full"></div>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-3 gap-8">

        <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:shadow-blue-500/10 transition border border-white/10">
          <div className="text-3xl mb-3">📄</div>
          <h3 className="text-xl font-semibold mb-2">
            Upload PDFs
          </h3>
          <p className="text-gray-400">
            Securely upload your files with cloud integration and fast processing.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:shadow-blue-500/10 transition border border-white/10">
          <div className="text-3xl mb-3">✂️</div>
          <h3 className="text-xl font-semibold mb-2">
            Select Pages
          </h3>
          <p className="text-gray-400">
            Intuitive interface to choose exactly what you need from your PDF.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:shadow-blue-500/10 transition border border-white/10">
          <div className="text-3xl mb-3">⚡</div>
          <h3 className="text-xl font-semibold mb-2">
            Instant Download
          </h3>
          <p className="text-gray-400">
            Generate and download your new PDF within seconds.
          </p>
        </div>

      </section>

      {/* CTA SECTION */}
     <section className="text-center py-20 bg-gradient-to-r from-gray-900 via-gray-950 to-black border-t border-white/10">

  <h2 className="text-3xl md:text-4xl font-bold text-white">
    Ready to simplify your workflow? 🚀
  </h2>

  <p className="mt-4 text-gray-400">
    Join Extracto and experience effortless PDF processing.
  </p>

  <button
    onClick={() => navigate("/signup")}
    className="mt-8 px-8 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg hover:scale-105 transition"
  >
    Start Now
  </button>

</section>

    </div>
  );
}