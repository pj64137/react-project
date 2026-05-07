import React from "react";
import { Link } from "react-router-dom";
import Banner from "../components/Banner";
import heroImage from "../assets/hero.webp";
import CounterSection from "../components/CounterSection";
import CardSection from "../components/CardSection";
import AccordionSection from "../components/AccordionSection";
import TabsSection from "../components/TabsSection";

export default function Home() {

  const heroData = {
    title: "Welcome to Our Website",
    desc: "We provide modern solutions for your business growth.",
    image: heroImage
  };

  return (
    <div>

      {/* Banner */}
      <Banner />

      {/* Hero Section */}
      <HeroSection
        title={heroData.title}
        desc={heroData.desc}
        image={heroData.image}
      />

       {/* Counter Section */}
      <CounterSection />

       {/* Card Section */}
      <CardSection />

      {/* Accordion Section */}
      <AccordionSection />

       {/* Tab Section */}
      <TabsSection />

    </div>
  );
}

/* 👇 Hero Section (same file component) */
function HeroSection({ title, desc, image }) {
  return (
    <section className="w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-12">

      {/* Left Side */}
      <div className="md:w-1/2 space-y-5 text-left">

        <h1 className="text-4xl md:text-5xl font-bold">
          {title}
        </h1>

        <p className="text-gray-600 text-lg pb-4">
          {desc}
        </p>

        {/* Button → About Page Link */}
        <Link to="/about">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>
        </Link>

      </div>

      {/* Right Side Image */}
      <div className="md:w-1/2 flex justify-end mt-8 md:mt-0">
        <img
          src={image}
          alt="hero"
          className="max-w-md w-full object-contain"
        />
      </div>

    </section>
  );
}