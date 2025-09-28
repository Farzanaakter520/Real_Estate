import React from "react";
import Hero from "../components/Hero";
import PropertyList from "../components/PropertyList";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <Hero />

      {/* Patterned Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-100 via-white-200 to-white-100">
        {/* Decorative dots pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(18, 14, 14, 0.05) 1px,transparent 1px)] bg-[length:20px_20px] pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white-900">
            Featured Properties
          </h2>
          <p className="text-gray-700 mb-10">
            Explore the best homes and apartments available in your city.
          </p>

          {/* Property Cards */}
          <PropertyList />
        </div>
      </section>
    </div>
  );
}
