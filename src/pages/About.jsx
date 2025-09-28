import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-10 md:h-20 flex items-center justify-center text-center text-white bg-blue-600">
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <h1 className="relative z-10 text-3xl md:text-5xl font-bold">
          About Us
        </h1>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-6 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="About Real Estate"
              className="rounded-lg shadow-lg"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
            <p className="text-gray-700 mb-4">
              Welcome to 🏡 Real Estate! We are dedicated to helping you find your dream home.  
              With years of experience in the real estate market, we provide trustworthy listings, expert advice, and seamless property transactions.
            </p>
            <p className="text-gray-700 mb-4">
              Whether you are buying, selling, or renting, our mission is to make your journey simple, transparent, and enjoyable.  
              Browse through our curated properties or get in touch with our team for personalized assistance.
            </p>
            <p className="text-gray-700">
              Our vision is to connect people with their perfect homes and create a community where everyone can live comfortably and happily.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-gray-100 py-12 md:py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
          <div>
            <h3 className="text-2xl font-semibold mb-2">Our Mission</h3>
            <p className="text-gray-700">
              To simplify real estate transactions and provide exceptional service for all our clients.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-2">Our Values</h3>
            <p className="text-gray-700">
              Integrity, transparency, customer satisfaction, and innovation are at the core of everything we do.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-2">Our Vision</h3>
            <p className="text-gray-700">
              To become the most trusted real estate platform in Bangladesh, helping people find their dream homes easily.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
