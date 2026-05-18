import { useState } from "react";
import registerUser from "../registerUser";
import { useNavigate, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { sendEmail } from "../Components/emailjs";
import {
  faEnvelope,
  faLock,
  faUserPlus,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState("");

  const handleRegister = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccessMessage("");

      const result = await registerUser(email, password);

      if (result.user) {
        await sendEmail({
          subject: "Your HV_Cloths Order Has Been Confirmed 🎉",
          user_name: email.split("@")[0],
          user_email: email,
          message: `
Welcome to HV_Cloths!

Your account has been created successfully, and you’re now part of our fashion community.

You can now:

• Explore the latest collections
• Save your favorite products
• Place orders easily
• Track your purchases anytime

We’re excited to have you with us and can’t wait for you to start shopping.

If you need any help, feel free to contact our support team anytime.

Thank you for joining HV_Cloths ❤️

Best Regards,
Team HV_Cloths
        `,
        });

        setSuccessMessage(
          "Welcome to the club! Your account is ready. Redirecting...",
        );

        setTimeout(() => {
          navigate("/login");
        }, 2500);
      } else {
        switch (result.error) {
          case "auth/email-already-in-use":
            setError(
              "This email is already part of our community. Try logging in!",
            );
            break;

          case "auth/weak-password":
            setError("Make your password stronger (at least 6 characters).");
            break;

          case "auth/invalid-email":
            setError("Please enter a valid email address.");
            break;

          default:
            setError("Our servers hit a snag. Please try again.");
        }
      }
    } catch (error) {
      console.error(error);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a0033] p-4">
      {/* Back Button Overlay (top-left) */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 p-3 sm:p-4 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white rounded-full transition-all z-20 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50 border border-white/10 shadow-lg"
        title="Back to Home"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#ff4500] opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#ff4500] opacity-10 rounded-full blur-3xl"></div>
      </div>

      <div className="bg-white w-full max-w-md mx-auto rounded-2xl sm:rounded-[2.5rem] shadow-2xl overflow-hidden relative z-10 border border-white/10">
        {/* Branding */}
        <div className="bg-[#f5f5f5] pt-8 sm:pt-12 pb-5 sm:pb-8 px-5 sm:px-8 text-center">
          <h1 className="text-2xl sm:text-3xl font-black text-[#1a0033] tracking-tighter">
            HV_CLOTHS
          </h1>
          <p className="text-gray-400 text-[10px] sm:text-sm mt-1 sm:mt-2">
            Join the community
          </p>
        </div>

        {/* Form */}
        <div className="p-5 sm:p-8 md:p-10 flex flex-col gap-5 sm:gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1a0033]">
              Create Account
            </h2>
            <p className="text-gray-400 text-[10px] sm:text-xs uppercase tracking-widest font-bold mt-1">
              Start your journey
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {/* Email */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center text-gray-400">
                <FontAwesomeIcon icon={faEnvelope} className="text-sm" />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-[#f5f5f5] border-2 border-transparent focus:border-[#ff4500] focus:bg-white 
          py-3 sm:py-4 pl-10 sm:pl-11 rounded-xl sm:rounded-2xl text-sm sm:text-base outline-none"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center text-gray-400">
                <FontAwesomeIcon icon={faLock} className="text-sm" />
              </div>
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-[#f5f5f5] border-2 border-transparent focus:border-[#ff4500] focus:bg-white 
          py-3 sm:py-4 pl-10 sm:pl-11 rounded-xl sm:rounded-2xl text-sm sm:text-base outline-none"
                onChange={(e) => setPassword(e.target.value)}
              />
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
            onClick={handleRegister}
            disabled={loading || !email || !password}
            className="w-full bg-[#ff4500] hover:bg-[#e63e00] text-white 
      py-3 sm:py-4 rounded-xl sm:rounded-2xl text-sm sm:text-lg font-bold 
      transition-all active:scale-95 disabled:opacity-70"
          >
            {loading ? "Creating..." : "REGISTER"}
          </button>

          <div className="text-center">
            <p className="text-gray-500 text-xs sm:text-sm">
              Already a member?{" "}
              <Link
                to="/login"
                className="text-[#ff4500] font-bold hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="h-1.5 sm:h-2 bg-gradient-to-r from-[#1a0033] via-[#ff4500] to-[#1a0033]"></div>
      </div>
    </div>
  );
};

export default Register;
