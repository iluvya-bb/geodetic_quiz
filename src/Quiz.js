import React, { useState, useEffect } from "react";

// Utility function to shuffle an array
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function Quiz({
  question,
  allTerms,
  onAnswer,
  questionNumber,
  totalQuestions,
}) {
  const [options, setOptions] = useState([]);

  // This effect runs whenever the 'question' prop changes
  useEffect(() => {
    const correctAnswer = question.english_term;

    // Get a list of all other terms to use as wrong answers
    const allOtherTerms = allTerms
      .map((term) => term.english_term)
      .filter((term) => term !== correctAnswer);

    // Get 3 random wrong answers
    const shuffledWrongAnswers = shuffleArray(allOtherTerms).slice(0, 3);

    // Combine and shuffle the final 4 options
    const finalOptions = shuffleArray([...shuffledWrongAnswers, correctAnswer]);

    setOptions(finalOptions);
  }, [question, allTerms]); // Re-run when the question changes

  return (
    <div className="quiz-area">
      <div className="question">{question.todorhoilolt}</div>

      <div className="options-container">
        {options.map((option, index) => (
          <button
            key={index}
            className="option-btn"
            onClick={() => onAnswer(option)} // Pass the selected option text
          >
            {option}
          </button>
        ))}
      </div>

      <div className="progress">
        Асуулт {questionNumber} / {totalQuestions}
      </div>
    </div>
  );
}

export default Quiz;
