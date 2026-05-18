import React, { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // 'idle' | 'success' | 'error'
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.trim()) {
      setStatus("error");
      setMsg("Email address is required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setStatus("error");
      setMsg("Please enter a valid email.");
      return;
    }

    // Success
    setStatus("success");
    setMsg("Subscribed! Welcome to the squad.");
    setEmail(""); // Erase value

    // Reset message after 5 seconds
    setTimeout(() => {
      setStatus("idle");
      setMsg("");
    }, 5000);
  };

  return (
    <section className="bg-[#f5f5f5] py-14 sm:py-20 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Card */}
        <div className="relative rounded-[2rem] sm:rounded-[3rem] bg-[#1a0033] overflow-hidden shadow-[0_20px_60px_rgba(26,0,51,0.25)]">
          {/* Glow (scaled down for mobile) */}
          <div className="absolute top-0 right-0 w-48 sm:w-80 h-48 sm:h-80 bg-[#ff4500]/10 blur-[60px] sm:blur-[100px] rounded-full" />
          <div className="absolute -bottom-10 -left-10 w-40 sm:w-64 h-40 sm:h-64 bg-[#ff4500]/5 blur-[50px] sm:blur-[80px] rounded-full" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 sm:gap-12 p-6 sm:p-10 md:p-16 items-center text-center lg:text-left">
            {/* LEFT */}
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3">
                <span className="h-[1px] w-8 sm:w-12 bg-[#ff4500]"></span>
                <span className="text-[#ff4500] text-[10px] sm:text-xs font-black uppercase tracking-[0.3em]">
                  Exclusive Access
                </span>
              </div>

              <h2 className="text-[#f5f5f5] text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">
                Discover What’s Next <br />
                <span className="text-[#ff4500]">Before Everyone Else</span>
              </h2>

              <p className="text-[#f5f5f5]/60 text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                Early drops, limited collections, and insider offers — delivered
                straight to your inbox.
              </p>
            </div>

            {/* RIGHT */}
            <div className="relative">
              <div className="bg-white/5 backdrop-blur-xl p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border border-white/10 shadow-xl">
                <form
                  className="space-y-3 sm:space-y-4"
                  onSubmit={handleSubmit}
                >
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-[#1a0033] border border-white/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-5 text-sm sm:text-base text-[#f5f5f5] placeholder:text-white/30 focus:outline-none focus:border-[#ff4500] transition-all"
                  />

                  <button className="w-full bg-[#ff4500] text-white py-3 sm:py-5 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm uppercase tracking-[0.15em] shadow-lg hover:scale-[1.02] active:scale-95 transition-all cursor-pointer">
                    Get Access
                  </button>
                </form>

                {status === "error" && (
                  <p className="text-red-400 text-xs font-semibold mt-3 text-center animate-in fade-in duration-200">
                    ⚠️ {msg}
                  </p>
                )}

                {status === "success" && (
                  <div className="mt-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 py-3 rounded-xl text-center font-bold text-xs sm:text-sm uppercase tracking-wider animate-in fade-in zoom-in duration-300">
                    🎉 {msg}
                  </div>
                )}

                <p className="text-center mt-4 sm:mt-6 text-[9px] sm:text-[10px] text-white/30 uppercase tracking-widest">
                  No spam. Unsubscribe anytime.
                </p>
              </div>

              {/* Icon (hidden on mobile already good) */}
              <div className="absolute -top-5 -right-5 h-12 w-12 sm:h-16 sm:w-16 bg-[#ff4500] rounded-xl sm:rounded-2xl flex items-center justify-center text-lg sm:text-2xl shadow-xl rotate-12 hidden md:flex">
                ✉️
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
