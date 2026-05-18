import { useState } from "react";
import loginUser from "../loginUser";
import { useNavigate, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import {
  faEnvelope,
  faLock,
  faSignInAlt,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

const LogIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await loginUser(email, password);

      if (result.user) {
        navigate("/");
      } else {
        switch (result.error) {
          case "auth/invalid-credential":
            setError("Incorrect email or password.");
            break;

          case "auth/invalid-email":
            setError("Please enter a valid email.");
            break;

          default:
            setError("Login failed. Please try again.");
        }
      }
    } catch (error) {
      console.error(error);
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a0033] p-4 font-sans relative overflow-hidden">
      <button
        onClick={() => navigate("/")}
        className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 p-3 sm:p-4 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white rounded-full transition-all z-20 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50 border border-white/10 shadow-lg"
        title="Back to Home"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Soft Glow Background Elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#ff4500] opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#ff4500] opacity-10 rounded-full blur-3xl"></div>

      <div className="bg-white w-full max-w-md mx-auto rounded-2xl sm:rounded-[2.5rem] shadow-2xl overflow-hidden relative z-10 border border-white/10">
        {/* Top Branding */}
        <div className="bg-[#f5f5f5] pt-8 sm:pt-12 pb-5 sm:pb-8 px-5 sm:px-8 text-center">
          <h1 className="text-2xl sm:text-4xl font-black text-[#1a0033] tracking-tighter italic">
            HV_CLOTHS
          </h1>
          <p className="text-[8px] sm:text-[10px] text-gray-400 font-bold uppercase tracking-[0.25em] mt-1 sm:mt-2">
            Welcome Back
          </p>
        </div>

        {/* Form */}
        <div className="p-5 sm:p-8 md:p-12 flex flex-col gap-5 sm:gap-7">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1a0033]">
              Sign In
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm">
              Enter your details to continue
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {/* Email */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center text-gray-400">
                <FontAwesomeIcon icon={faEnvelope} className="text-sm" />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-[#f5f5f5] border-2 border-transparent focus:border-[#ff4500] focus:bg-white 
          py-3 sm:py-4 pl-10 sm:pl-12 rounded-xl sm:rounded-2xl text-sm sm:text-base outline-none"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center text-gray-400 pb-6">
                <FontAwesomeIcon icon={faLock} className="text-sm" />
              </div>
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-[#f5f5f5] border-2 border-transparent focus:border-[#ff4500] focus:bg-white 
          py-3 sm:py-4 pl-10 sm:pl-12 rounded-xl sm:rounded-2xl text-sm sm:text-base outline-none"
                onChange={(e) => setPassword(e.target.value)}
              />

              <div className="flex justify-end mt-1">
                <button className="text-[10px] sm:text-[11px] text-gray-400 hover:text-[#ff4500] uppercase">
                  Forgot?
                </button>
              </div>
            </div>
          </div>

          {/* Error */}
          <div className="min-h-[24px] my-2 transition-all duration-300">
            {error && (
              <div className="flex items-center justify-content gap-2 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm rounded tracking-wide animate-fade-in">
                <span className="font-bold">✕</span>
                <p className="font-medium">{error}</p>
              </div>
            )}

            {successMessage && (
              <div className="flex items-center justify-content gap-2 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm rounded tracking-wide animate-fade-in">
                <span className="font-bold">✓</span>
                <p className="font-medium">{successMessage}</p>
              </div>
            )}
          </div>

          {/* Button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-[#ff4500] hover:bg-[#e63e00] text-white 
      py-3 sm:py-4 rounded-xl sm:rounded-2xl text-sm sm:text-lg font-bold 
      transition-all active:scale-95"
          >
            {loading ? "Authenticating..." : "SIGN IN"}
          </button>

          <div className="text-center">
            <p className="text-gray-500 text-xs sm:text-sm">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-[#ff4500] font-bold hover:underline"
              >
                Register
              </Link>
            </p>
          </div>
        </div>

        <div className="h-1.5 sm:h-2 bg-gradient-to-r from-[#1a0033] via-[#ff4500] to-[#1a0033]"></div>
      </div>
    </div>
  );
};

export default LogIn;
