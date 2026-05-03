import React from "react";
import Hero from "../Components/Hero";
import FeatureSection from "../Components/FeatureSection";
import Category from "../Components/Category";
import PromoBanner from "../Components/PromoBanner";
import WhyChooseUs from "../Components/WhyChooseUs";
import Newsletter from "../Components/Newsletter";

export default function Home() {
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
