import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const PromoBanner = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <section className="bg-[#f5f5f5] py-12 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        {/* The Banner Container */}
        <div className="relative w-full min-h-[450px] rounded-[3rem] bg-[#1a0033] overflow-hidden flex items-center shadow-2xl">
          {/* Background Decorative Elements */}
          <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none bg-[radial-gradient(circle_at_70%_50%,#ff4500_0%,transparent_50%)]" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-[#ff4500]/10 blur-[100px] rounded-full" />

          <div className="relative z-10 w-full grid md:grid-cols-2 items-center gap-10 px-8 md:px-20 py-12">
            {/* LEFT SIDE: TEXT CONTENT */}
            <div className="text-center md:text-left space-y-6">
              <div className="inline-block px-4 py-1 rounded-full bg-[#ff4500] text-white text-[10px] font-black uppercase tracking-[0.3em] animate-pulse">
                Flash Sale
              </div>

              <h2 className="text-[#f5f5f5] text-4xl md:text-6xl font-black leading-tight uppercase italic">
                Summer <br />
                <span className="text-[#ff4500]">Collection</span>
              </h2>

              <div className="flex items-center justify-center md:justify-start gap-4">
                <span className="text-[#f5f5f5] text-5xl md:text-7xl font-black">
                  50%
                </span>
                <div className="text-left">
                  <p className="text-[#ff4500] font-bold text-xl uppercase leading-none">
                    OFF
                  </p>
                  <p className="text-[#f5f5f5]/50 text-xs uppercase tracking-widest">
                    Store Wide
                  </p>
                </div>
              </div>

              <p className="text-[#f5f5f5]/60 text-sm md:text-base max-w-sm">
                Redefine your style with our premium couture. Limited time offer
                only for our summer drop.
              </p>

              <button
                className="bg-[#f5f5f5] text-[#1a0033] px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-[#ff4500] hover:text-white transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl shadow-black/20"
                onClick={() => navigate("/search")}
              >
                Claim Offer
              </button>
            </div>

            {/* RIGHT SIDE: VISUAL BREAK (The Styled Frame) */}
            <div className="relative hidden md:flex justify-center items-center">
              {/* This mimics your category/hero frame style */}
              <div className="w-[300px] h-[400px] rounded-[2.5rem] border-[12px] border-white/5 shadow-2xl overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-700">
                <div
                  className="w-full h-full scale-110 hover:scale-100 transition-transform duration-1000"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1599556367460-056bff5d51de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHN1bW1lciUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D')`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0033] via-transparent to-transparent opacity-60" />
              </div>

              {/* Floating Price Tag */}
              <div className="absolute top-10 right-0 bg-[#ff4500] text-white h-20 w-20 rounded-full flex flex-col items-center justify-center shadow-2xl -rotate-12 animate-bounce">
                <span className="text-[10px] font-bold">ONLY</span>
                <span className="text-xl font-black">₹499</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
