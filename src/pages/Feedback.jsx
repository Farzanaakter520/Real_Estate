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

  const quickOptions = ["Great site!", "Need more info", "Other"];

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

  const undoLast = () => {
    const updated = allFeedback.slice(1);
    setAllFeedback(updated);
    localStorage.setItem("feedback", JSON.stringify(updated));
  };

  const averageRating =
    allFeedback.length > 0
      ? (allFeedback.reduce((sum, fb) => sum + fb.rating, 0) / allFeedback.length).toFixed(1)
      : 0;

  const optionCount = allFeedback.reduce((acc, fb) => {
    if (fb.quickOption) acc[fb.quickOption] = (acc[fb.quickOption] || 0) + 1;
    return acc;
  }, {});
  const mostSelectedOption =
    Object.keys(optionCount).length > 0
      ? Object.keys(optionCount).reduce((a, b) => (optionCount[a] > optionCount[b] ? a : b))
      : "";

  const getSentiment = (msg) => {
    if (!msg) return "Neutral";
    const positiveWords = ["good", "great", "love", "awesome", "excellent"];
    const negativeWords = ["bad", "poor", "terrible", "hate", "worse"];
    const lower = msg.toLowerCase();
    if (positiveWords.some((w) => lower.includes(w))) return "Positive";
    if (negativeWords.some((w) => lower.includes(w))) return "Negative";
    return "Neutral";
  };

  const sentimentColors = {
    Positive: "bg-green-100 text-green-800",
    Negative: "bg-red-100 text-red-800",
    Neutral: "bg-gray-100 text-gray-700",
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md transition transform hover:scale-105 duration-300"
      >
        <h2 className="text-3xl font-bold mb-6 text-blue-700 text-center">
          Give Your Feedback
        </h2>

        {/* Star rating with animation */}
        <div className="flex justify-center mb-4 space-x-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              type="button"
              key={star}
              className={`text-4xl transform transition-transform duration-200 ${
                star <= (hover || rating) ? "text-yellow-400 scale-125 animate-pulse" : "text-gray-300"
              }`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
            >
              ★
            </button>
          ))}
        </div>

        {/* Quick options with animated background */}
        <div className="mb-4 flex flex-wrap justify-center gap-2">
          {quickOptions.map((opt) => (
            <button
              type="button"
              key={opt}
              onClick={() => setQuickOption(opt)}
              className={`px-4 py-2 rounded-full border font-medium transition-all duration-300 ${
                quickOption === opt
                  ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-blue-200 hover:text-blue-800"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Message */}
        <textarea
          placeholder="Your message (optional)"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full mb-4 px-4 py-3 border rounded-xl focus:outline-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          rows={4}
        />

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-xl hover:from-blue-700 hover:to-purple-700 shadow-md transition"
        >
          Submit Feedback
        </button>

        {/* Undo last feedback */}
        {allFeedback.length > 0 && (
          <button
            type="button"
            onClick={undoLast}
            className="w-full mt-2 bg-gray-300 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-400 transition"
          >
            Undo Last Feedback
          </button>
        )}

        {submitted && (
          <p className="text-green-600 mt-4 text-center animate-fade-in">
            Thank you for your feedback!
          </p>
        )}
      </form>

      {/* Summary */}
      {allFeedback.length > 0 && (
        <div className="mt-8 w-full max-w-md space-y-4">
          <div className="bg-white p-4 rounded-xl shadow-md text-center">
            <p className="font-semibold">Average Rating: ⭐ {averageRating} / 5</p>
            {mostSelectedOption && (
              <p className="mt-1">Most Selected Option: <span className="font-medium">{mostSelectedOption}</span></p>
            )}
          </div>

          <h3 className="text-2xl font-bold text-blue-700 text-center">Previous Feedback</h3>
          <div className="space-y-4">
            {allFeedback.map((fb, idx) => (
              <div
                key={idx}
                className="bg-white p-4 rounded-xl shadow-md border transform transition duration-300 hover:scale-105"
              >
                <div className="text-yellow-400 mb-2">
                  {"★".repeat(fb.rating)}
                  <span className="text-gray-300">{"★".repeat(5 - fb.rating)}</span>
                </div>
                {fb.quickOption && (
                  <p className="font-semibold mb-1">{fb.quickOption}</p>
                )}
                {fb.message && (
                  <p className="text-gray-700 mb-1">{fb.message}</p>
                )}
                <span
                  className={`inline-block px-3 py-1 text-sm rounded-full ${sentimentColors[getSentiment(fb.message)]}`}
                >
                  {getSentiment(fb.message)}
                </span>
                <p className="text-gray-400 text-xs mt-1 text-right">
                  {new Date(fb.date).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
