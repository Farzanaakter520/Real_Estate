import React, { useState, useEffect } from "react";

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [quickOption, setQuickOption] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [allFeedback, setAllFeedback] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("feedback")) || [];
    setAllFeedback(saved);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0 && !quickOption && !message) {
      alert("Please provide some feedback!");
      return;
    }

    const newFeedback = { rating, quickOption, message, date: new Date() };
    const updatedFeedback = [newFeedback, ...allFeedback];
    setAllFeedback(updatedFeedback);
    localStorage.setItem("feedback", JSON.stringify(updatedFeedback));
    setSubmitted(true);

    setRating(0);
    setHover(0);
    setQuickOption("");
    setMessage("");

    setTimeout(() => setSubmitted(false), 3000);
  };

  const quickOptions = ["Great site!", "Need more info", "Other"];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-blue-700">Give Your Feedback</h2>

        <div className="flex items-center mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              type="button"
              key={star}
              className={`text-3xl ${
                star <= (hover || rating) ? "text-yellow-400" : "text-gray-300"
              }`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
            >
              ★
            </button>
          ))}
        </div>

        <div className="mb-4">
          {quickOptions.map((opt) => (
            <button
              type="button"
              key={opt}
              onClick={() => setQuickOption(opt)}
              className={`mr-2 mb-2 px-3 py-1 rounded border ${
                quickOption === opt
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-gray-100 text-gray-700 border-gray-300"
              } hover:bg-blue-500 hover:text-white transition`}
            >
              {opt}
            </button>
          ))}
        </div>

        <textarea
          placeholder="Your message (optional)"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full mb-4 px-3 py-2 border rounded"
          rows={4}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Submit Feedback
        </button>

        {submitted && (
          <p className="text-green-600 mt-4 text-center">Thank you for your feedback!</p>
        )}
      </form>

      {allFeedback.length > 0 && (
        <div className="mt-8 w-full max-w-md">
          <h3 className="text-xl font-bold mb-2 text-blue-700">Previous Feedback</h3>
          <div className="space-y-4">
            {allFeedback.map((fb, idx) => (
              <div key={idx} className="bg-white p-4 rounded shadow-sm border">
                <div className="text-yellow-400 mb-1">
                  {"★".repeat(fb.rating)}
                  <span className="text-gray-300">{"★".repeat(5 - fb.rating)}</span>
                </div>
                {fb.quickOption && <p className="font-semibold">{fb.quickOption}</p>}
                {fb.message && <p className="text-gray-700">{fb.message}</p>}
                <p className="text-gray-400 text-sm">{new Date(fb.date).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
