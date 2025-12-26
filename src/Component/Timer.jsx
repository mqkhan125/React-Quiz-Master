import React, { useEffect, useState } from "react";

const Timer = ({ setIsOver }) => {
  const [leftTime, setLeftTime] = useState(60);

  useEffect(() => {
    const interval = setInterval(() => {
      setLeftTime((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsOver(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [setIsOver]);

  return (
    <div className="mb-6 text-center">
      <h1
        className={`text-xl font-bold transition-colors duration-300 ${
          leftTime <= 10 ? "text-red-400" : "text-green-400"
        }`}
      >
        ⏱ Time Left: {leftTime}s
      </h1>
    </div>
  );
};

export default Timer;
