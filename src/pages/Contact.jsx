import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef();
  const [messageSent, setMessageSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID", // EmailJS service ID
        "YOUR_TEMPLATE_ID", // EmailJS template ID
        form.current,
        "YOUR_PUBLIC_KEY" // EmailJS public key
      )
      .then(
        (result) => {
          console.log(result.text);
          setMessageSent(true);
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
        }
      );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <form
        ref={form}
        onSubmit={sendEmail}
        className="bg-white shadow-2xl rounded-xl p-8 sm:p-10 w-full max-w-lg transition-transform transform hover:scale-105"
      >
        <h2 className="text-3xl font-extrabold mb-6 text-blue-700 text-center">
          Contact Us
        </h2>

        <div className="mb-4">
          <label className="block mb-2 font-semibold text-gray-700">Your Name</label>
          <input
            type="text"
            name="user_name"
            required
            placeholder="John Doe"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-semibold text-gray-700">Your Email</label>
          <input
            type="email"
            name="user_email"
            required
            placeholder="john@example.com"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-semibold text-gray-700">Message</label>
          <textarea
            name="message"
            required
            placeholder="Write your message..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
            rows="5"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Send Message
        </button>

        {messageSent && (
          <p className="text-green-600 font-medium mt-4 text-center">
            ✅ Message sent successfully!
          </p>
        )}
      </form>
    </div>
  );
}
