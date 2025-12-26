import React, { useState } from "react";
import questions from "./Questions.json";

const Questions = ({ setIsOver, setScore }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleOptionsClick = (selectedOption) => {
    if (selectedOption === questions[currentIndex].answer) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsOver(true);
    }
  };

  const currentQuestion = questions[currentIndex];

  return (
    <div className="bg-gray-900/80 p-8 rounded-2xl shadow-xl w-full max-w-2xl">
      {/* Question Number */}
      <p className="text-sm text-gray-400 mb-2">
        Question {currentQuestion.qno} / {questions.length}
      </p>

      {/* Question */}
      <h2 className="text-2xl font-semibold mb-6">
        {currentQuestion.question}
      </h2>

      {/* Options */}
      <div className="grid gap-4">
        {currentQuestion.options.map((option) => (
          <button
            key={option}
            onClick={() => handleOptionsClick(option)}
            className="bg-gray-800 hover:bg-indigo-600 transition-all py-3 px-4 rounded-xl text-left font-medium"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Questions;
