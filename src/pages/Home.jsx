import React, { useLayoutEffect } from "react";
import Hero from "../Components/Hero";
import FeatureSection from "../Components/FeatureSection";
import Category from "../Components/Category";
import PromoBanner from "../Components/PromoBanner";
import WhyChooseUs from "../Components/WhyChooseUs";
import Newsletter from "../Components/Newsletter";

export default function Home() {
  useLayoutEffect(() => {
    const savedScroll = sessionStorage.getItem("homeScroll");
    if (!savedScroll) return;

    let attempts = 0;

    const restoreScroll = () => {
      window.scrollTo(0, parseInt(savedScroll, 10));
      attempts++;

      // stop after successful restore or too many attempts
      if (
        Math.abs(window.scrollY - parseInt(savedScroll, 10)) < 50 ||
        attempts > 60
      ) {
        clearInterval(interval);
        sessionStorage.removeItem("homeScroll");
      }
    };

    const interval = setInterval(restoreScroll, 50);

    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <Hero />
      <FeatureSection />
      <PromoBanner />
      <Category />
      <WhyChooseUs />
      <Newsletter />
    </>
  );
}
