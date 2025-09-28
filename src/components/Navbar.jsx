import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <div className="text-2xl font-bold text-blue-600">
        <Link to="/">🏡 Real Estate</Link>
      </div>

      {/* Menu Links */}
      <ul className="flex space-x-6 text-gray-700 font-medium">
        <li>
          <Link to="/" className="hover:text-blue-600">Home</Link>
        </li>
        <li>
          <Link to="/listings" className="hover:text-blue-600">Listings</Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-blue-600">About</Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
        </li>
        <li>
          <Link to="/feedback" className="hover:text-blue-600">
            Feedback
          </Link>
        </li>
      </ul>

      {/* Right Section (Buttons) */}
      <div className="flex items-center space-x-4">
        <Link
          to="/login"
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Sign Up
        </Link>
        
      </div>
    </nav>
  );
};

export default Navbar;
