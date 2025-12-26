import React, { useState } from "react";
import Timer from "./Component/Timer";
import Questions from "./Component/Questions";
import Result from "./Component/Result";

const App = () => {
  const [isOver, setIsOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameId, setGameId] = useState(1);

  const handleReset = () => {
    setIsOver(false);
    setScore(0);
    setGameId((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white px-4">
      {/* App Title */}
      <h1 className="text-4xl font-extrabold mb-8 text-yellow-400 drop-shadow-lg">
        ⚡ React Quiz Game
      </h1>

      {/* Main Content */}
      {isOver ? (
        <Result score={score} handleReset={handleReset} />
      ) : (
        <div className="flex flex-col items-center gap-6 w-full">
          <Timer setIsOver={setIsOver} key={`${gameId}-timer`} />

          <Questions
            setIsOver={setIsOver}
            setScore={setScore}
            key={`${gameId}-questions`}
          />
        </div>
      )}

      {/* Footer */}
      <p className="mt-10 text-sm text-gray-400">
        Built with React + Vite + Tailwind CSS
      </p>
    </div>
  );
};

export default App;
