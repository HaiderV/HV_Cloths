import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  const slides = [
    {
      id: 1,
      title: "VINTAGE GLAMOUR",
      subtitle: "Summer Collection 2024",
      image:
        "https://img.freepik.com/free-photo/digital-art-style-illustration-fashion-designer_23-2151537701.jpg?semt=ais_hybrid&w=740&q=80",
      tag: "Limited Edition",
    },
    {
      id: 2,
      title: "URBAN MINIMALIST",
      subtitle: "Streetwear Essentials",
      image:
        "https://png.pngtree.com/thumb_back/fw800/background/20260117/pngtree-urban-streetwear-look-with-hoodie-and-cargo-pants-in-graffiti-alley-image_21140560.webp",
      tag: "New Arrivals",
    },
    {
      id: 3,
      title: "MODERN COUTURE",
      subtitle: "Redefining Elegance",
      image:
        "https://media.istockphoto.com/id/1284839442/photo/street-style-shoot-woman-on-pink-wall-swag-girl-wearing-jeans-jacket-grey-dress-sunglass.jpg?s=612x612&w=0&k=20&c=TC_BXO4OCjtpI7dPsMbhue0LmSwDCEsWZzhSJrnvK_Y=",
      tag: "Best Sellers",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    /* Added pb-[10vh] for significant bottom spacing */
    <section className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-4 sm:p-8 md:p-12 font-sans">
      {/* The Hero Card - Contained & Rounded */}
      <div className="relative w-full max-w-7xl min-h-[600px] bg-[#1A0033] rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl flex items-center">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#ff4500]/5 skew-x-12 transform translate-x-20 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#ff4500]/10 blur-[80px] rounded-full pointer-events-none" />

        <div className="relative z-10 w-full grid lg:grid-cols-2 gap-12 p-8 sm:p-16 items-center">
          {/* LEFT: TEXT CONTENT with Entrance Animation Key */}
          <div
            key={currentSlide}
            className="animate-in fade-in slide-in-from-left-8 duration-700 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff4500]/10 border border-[#ff4500]/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#ff4500] animate-ping"></span>
              <span className="text-[#FF4500] text-[10px] font-black uppercase tracking-widest">
                {slides[currentSlide].tag}
              </span>
            </div>

            <h2 className="text-[#f5f5f5] text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.1] mb-6">
              {slides[currentSlide].title.split(" ").map((word, i) => (
                <span key={i} className={i === 1 ? "text-[#ff4500]" : ""}>
                  {word}{" "}
                </span>
              ))}
            </h2>

            <p className="text-[#f5f5f5]/60 max-w-md mx-auto lg:mx-0 mb-10 text-base sm:text-lg leading-relaxed">
              {slides[currentSlide].subtitle}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button
                className="group relative bg-[#FF4500] text-white px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-[#ff4500]/20"
                onClick={() => navigate("/search")}
              >
                Shop Now
              </button>
              <button
                className="px-8 py-4 rounded-2xl border border-white/10 text-white font-bold backdrop-blur-md hover:bg-white/5 transition-all"
                onClick={() => navigate("/search")}
              >
                Explore Details
              </button>
            </div>
          </div>

          {/* RIGHT: IMAGE FRAME (YOUR IDEA) */}
          <div className="relative flex justify-center items-center h-full min-h-[450px]">
            {/* The Glow */}
            <div className="absolute w-[80%] h-[80%] bg-[#FF4500]/20 blur-[120px] rounded-full opacity-60 animate-pulse" />

            <div
              key={`img-${currentSlide}`}
              style={{
                backgroundImage: `url(${slides[currentSlide].image})`,
                backgroundPosition: "center",
                backgroundSize: "cover",
              }}
              className="relative w-[280px] h-[380px] sm:w-[340px] sm:h-[440px] lg:w-[380px] lg:h-[500px] 
               rounded-[2.5rem] border-[10px] border-white/5 
               shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_30px_60px_-12px_rgba(0,0,0,0.8)]
               transition-all duration-700 ease-out
               hover:scale-[1.02] hover:-rotate-2
               animate-in zoom-in-90 fade-in duration-1000
               group overflow-hidden"
            >
              {/* Inner Glass Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0033]/60 via-transparent to-transparent opacity-60" />

              {/* Animated Border Light */}
              <div className="absolute inset-0 rounded-[1.8rem] ring-1 ring-inset ring-[#FF4500]/30 group-hover:ring-[#FF4500]/60 transition-all" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-2 right-4 lg:right-10 bg-[#FF4500] text-white px-4 py-2 rounded-xl shadow-xl transform rotate-6 animate-bounce hidden sm:block">
              <p className="text-[10px] font-black uppercase tracking-widest">
                New Style
              </p>
            </div>
          </div>
        </div>

        {/* Slide Controls - Integrated into the card */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 lg:left-16 lg:translate-x-0 flex items-center gap-4">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className="group relative flex items-center justify-center h-8"
            >
              <div
                className={`transition-all duration-500 rounded-full ${
                  index === currentSlide
                    ? "w-10 bg-[#FF4500] h-2"
                    : "w-2 bg-white/20 h-2 group-hover:bg-white/40"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
