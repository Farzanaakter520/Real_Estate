import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaHome, FaEnvelope, FaPhone } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* Logo Section */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <FaHome className="text-blue-500 text-3xl" />
            <span className="text-2xl font-bold text-white">RealEstate</span>
          </div>
          <p className="text-sm text-gray-400">
            Find your dream home with us. The best apartments, villas, and cottages available.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-white text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
            <li><Link to="/listings" className="hover:text-blue-400">Listings</Link></li>
            <li><Link to="/about" className="hover:text-blue-400">About</Link></li>
            <li><Link to="/contact" className="hover:text-blue-400">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white text-lg font-semibold mb-4">Contact Us</h4>
          <p className="flex items-center gap-2 text-gray-400 mb-2">
            <FaEnvelope /> info@realestate.com
          </p>
          <p className="flex items-center gap-2 text-gray-400 mb-2">
            <FaPhone /> +880 1234 567 890
          </p>
          <p className="text-gray-400">Dhaka, Bangladesh</p>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white text-lg font-semibold mb-4">Newsletter</h4>
          <p className="text-gray-400 mb-4 text-sm">
            Subscribe to get latest property updates.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-3 py-2 rounded-l-lg text-gray-900 focus:outline-none w-full"
            />
            <button className="bg-blue-600 px-4 py-2 rounded-r-lg hover:bg-blue-700">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Social Media */}
      <div className="mt-10 flex justify-center space-x-6">
        <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-blue-400">
          <FaFacebookF size={20} />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-blue-400">
          <FaTwitter size={20} />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-pink-400">
          <FaInstagram size={20} />
        </a>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} RealEstate. All rights reserved.
      </div>

      {/* Back to Top */}
      <div className="text-center mt-4">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-blue-400 hover:text-blue-600 text-sm"
        >
          ↑ Back to Top
        </button>
      </div>
    </footer>
  );
}
