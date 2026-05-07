import React from 'react';
import CounterSection from "../components/CounterSection";
import CardSection from '../components/CardSection';
import { Link } from "react-router-dom";
import heroImage from "../assets/hero.webp";
import LifeSection from '../components/LifeSection';

export default function About() {

  const heroData = {
    title: "About Us",
    desc: "We are building amazing React applications with modern UI.",
    image: heroImage
  };

  return (
    <div>

      <HeroSection
        title={heroData.title}
        desc={heroData.desc}
        image={heroData.image}
      />

       {/* Card Section */}
      <CardSection />

    {/* Life Section */}
      <LifeSection />

    </div>
  );
}

/* 👇 Hero Section */
function HeroSection({ title, desc, image }) {
  return (
    <section className="w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-12">

      <div className="md:w-1/2 space-y-5 text-left">

        <h1 className="text-4xl md:text-5xl font-bold">
          {title}
        </h1>

        <p className="text-gray-600 text-lg pb-4">
          {desc}
        </p>

        <Link to="/about">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>
        </Link>

      </div>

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