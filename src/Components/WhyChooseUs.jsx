import React from "react";

const WhyChooseUs = () => {
  const features = [
    {
      id: 1,
      title: "Free Shipping",
      desc: "On all orders above ₹999. No hidden costs, just pure style.",
      icon: "🚚",
      accent: "from-[#ff4500]/20",
    },
    {
      id: 2,
      title: "Easy Returns",
      desc: "7-day hassle-free return policy. If it doesn't fit, we fix it.",
      icon: "🔄",
      accent: "from-[#1a0033]/20",
    },
    {
      id: 3,
      title: "Secure Payment",
      desc: "100% encrypted checkout with all major UPI & Cards.",
      icon: "🔒",
      accent: "from-[#ff4500]/20",
    },
  ];

  return (
    <section className="bg-[#f5f5f5] py-24 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header - Matching previous sections */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="h-1 w-6 bg-[#ff4500] rounded-full"></span>
            <span className="text-[#ff4500] text-xs font-black uppercase tracking-[0.3em]">
              Our Promise
            </span>
          </div>
          <h2 className="text-4xl font-bold text-[#1A0033]">
            Why Shop <span className="text-[#ff4500]">With Us?</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group relative bg-white rounded-[2.5rem] p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_60px_rgba(26,0,51,0.1)] transition-all duration-500 overflow-hidden border border-transparent hover:border-[#ff4500]/20"
            >
              {/* Background Glow Effect */}
              <div
                className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${feature.accent} blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
              />

              {/* Icon Circle */}
              <div className="relative w-20 h-20 rounded-3xl bg-[#1a0033] flex items-center justify-center text-3xl mb-8 transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 shadow-xl shadow-[#1a0033]/20">
                {feature.icon}
                {/* Small Orange Dot */}
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#ff4500] rounded-full border-4 border-white"></div>
              </div>

              {/* Text Content */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-[#1A0033] mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>

              {/* Bottom Decorative Line */}
              <div className="absolute bottom-0 left-0 w-0 h-1.5 bg-[#ff4500] group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
