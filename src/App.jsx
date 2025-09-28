import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";       // Home import
import Listings from "./pages/Listings";
import About from "./pages/About";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";


export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Home page route */}
        <Route path="/" element={<Home />} />

        {/* Other routes */}
        <Route path="/listings" element={<Listings />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
       <Route path="/contact" element={<Contact />} /> {/* Contact route */}
       <Route path="/feedback" element={<Feedback />} /> {/* Feedback route */}
      </Routes>
    </Router>
  );
}
