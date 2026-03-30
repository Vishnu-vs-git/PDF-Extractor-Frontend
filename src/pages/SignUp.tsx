import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  validateSignup,
  type SignupErrors,
  type SignupForm
} from "../utils/validators";
import { authService } from "../services/authServices";
import Swal from "sweetalert2";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState<SignupForm>({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState<SignupErrors>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name as keyof SignupForm]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name as keyof SignupErrors]: undefined
    }));
  };

  const handleSubmit = async () => {
    const validationErrors = validateSignup(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const result = await authService.signUp(form);
        Swal.fire({
  icon: "success",
  title: "Success!",
  text: "Signup completed successfully.Please Login...",
});
      if (result) navigate("/login");
    } catch (err: unknown) {
      if (err instanceof Error) {
        console.log(err)
      } else {
        alert("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
    bg-gradient-to-br from-gray-950 via-slate-950 to-black text-white">

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="w-full max-w-md p-8 rounded-2xl 
        bg-white/5 backdrop-blur-xl border border-white/10 
        shadow-2xl shadow-black/40"
      >

        <h2 className="text-2xl font-bold text-center mb-6">
          Create Account 🚀
        </h2>

        {/* Name */}
        <div className="mb-4">
          <input
            name="name"
            value={form.name}
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg 
            bg-white/5 border border-white/10 
            text-white placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.name && (
            <p className="text-red-400 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div className="mb-4">
          <input
            name="email"
            type="email"
            value={form.email}
            placeholder="Email"
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg 
            bg-white/5 border border-white/10 
            text-white placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div className="mb-4">
          <input
            name="password"
            type="password"
            value={form.password}
            placeholder="Password"
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg 
            bg-white/5 border border-white/10 
            text-white placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.password && (
            <p className="text-red-400 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <input
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            placeholder="Confirm Password"
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg 
            bg-white/5 border border-white/10 
            text-white placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.confirmPassword && (
            <p className="text-red-400 text-sm mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-xl font-semibold text-white transition ${
            loading
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg shadow-indigo-500/30 hover:scale-[1.02]"
          }`}
        >
          {loading ? "Submitting..." : "Sign Up"}
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400 mt-4">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-400 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

      </form>
    </div>
  );
}