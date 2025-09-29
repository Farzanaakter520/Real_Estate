import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      className="relative h-[40vh] flex items-center justify-center text-center text-white"
      style={{
        backgroundImage:
          "url('https://imgs.search.brave.com/PFA7z6GCuj6C24kggjFCE9rxKuKjjJHRd0dZT3wpco8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE1/NjA0NDgwNzYtMjEz/MTgwZmU3ZDQ0P2Zt/PWpwZyZxPTYwJnc9/MzAwMCZpeGxpYj1y/Yi00LjEuMCZpeGlk/PU0zd3hNakEzZkRC/OE1IeHpaV0Z5WTJo/OE1UVjhmSEpsWVd3/bE1qQmxjM1JoZEdV/bE1qQmlkV2xzWkds/dVozeGxibnd3Zkh3/d2ZIeDhNQT09')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-3">
          Find Your Dream Home
        </h1>
        <p className="text-lg md:text-xl mb-8">
          Browse thousands of properties and discover the perfect place to live.
        </p>
        <Link
          to="/listings"
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
        >
          View Listings
        </Link>
      </div>
    </section>
  );
};

export default Hero;
