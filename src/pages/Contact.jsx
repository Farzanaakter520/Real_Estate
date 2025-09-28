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
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        ref={form}
        onSubmit={sendEmail}
        className="bg-white shadow-lg rounded-lg p-10 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-blue-700">Contact Us</h2>

        <label className="block mb-2 font-medium">Your Name</label>
        <input
          type="text"
          name="user_name"
          required
          className="w-full mb-4 px-3 py-2 border rounded"
        />

        <label className="block mb-2 font-medium">Your Email</label>
        <input
          type="email"
          name="user_email"
          required
          className="w-full mb-4 px-3 py-2 border rounded"
        />

        <label className="block mb-2 font-medium">Message</label>
        <textarea
          name="message"
          required
          className="w-full mb-4 px-3 py-2 border rounded"
          rows="5"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Send Message
        </button>

        {messageSent && (
          <p className="text-green-600 mt-4">Message sent successfully!</p>
        )}
      </form>
    </div>
  );
}
