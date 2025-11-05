import React from "react";

// A simple presentational component
function Scoreboard({ score, totalQuestions, onRetry }) {
  return (
    <div className="scoreboard">
      <h2>Шалгалт дууслаа!</h2>
      <p>
        Таны оноо: {score} / {totalQuestions}
      </p>
      <button className="retry-btn" onClick={onRetry}>
        Дахин оролдох
      </button>
    </div>
  );
}

export default Scoreboard;
