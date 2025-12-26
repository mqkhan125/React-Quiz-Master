import React from "react";

const Result = ({ score, handleReset }) => {
  // Feedback based on score
  const feedback =
    score >= 12
      ? "🎉 Excellent! You're a React Pro!"
      : score >= 8
      ? "👏 Great Job! Keep Practicing!"
      : score >= 5
      ? "🙂 Good Effort!"
      : "😔 Better Luck Next Time!";

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-gray-900/80 backdrop-blur-md p-10 rounded-3xl shadow-2xl text-center w-full max-w-md border border-gray-700">
        {/* Title */}
        <h1 className="text-3xl font-bold text-yellow-400 mb-6">Quiz Result</h1>

        {/* Score */}
        <h2 className="text-5xl font-extrabold text-green-400 mb-2">{score}</h2>
        <p className="text-lg text-gray-300 mb-4">Total Correct Answers</p>

        {/* Feedback */}
        <p className="text-xl font-semibold text-indigo-400 mb-8">{feedback}</p>

        {/* Restart Button */}
        <button
          onClick={handleReset}
          className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-emerald-600 hover:to-green-500 rounded-full text-white font-semibold transition-all duration-300 shadow-lg hover:scale-105"
        >
          🔄 Restart Quiz
        </button>
      </div>
    </div>
  );
};

export default Result;
