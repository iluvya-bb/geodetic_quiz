import React, { useState, useEffect } from "react";
import Quiz from "./Quiz";
import Scoreboard from "./Scoreboard";

const TOTAL_QUESTIONS = 30;

// Utility function to shuffle an array
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function App() {
  // All terms loaded from JSON
  const [allTerms, setAllTerms] = useState([]);
  // The 30 questions for the current quiz
  const [quizQuestions, setQuizQuestions] = useState([]);
  // 'loading', 'active', 'finished'
  const [quizStatus, setQuizStatus] = useState("loading");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [error, setError] = useState(null);

  // 1. Fetch data on initial load
  useEffect(() => {
    fetch("/dict.json") // Assumes dict.json is in the /public folder
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (data.length < TOTAL_QUESTIONS) {
          throw new Error(
            `Not enough terms in dict.json (need ${TOTAL_QUESTIONS}, found ${data.length})`,
          );
        }
        setAllTerms(data);
        setupQuiz(data); // Setup the first quiz
      })
      .catch((err) => {
        setError(err.message);
        setQuizStatus("loading"); // Keep it in 'loading' to show error
      });
  }, []); // Empty array means this runs once on mount

  // 2. Function to set up a new quiz
  const setupQuiz = (terms) => {
    const shuffledTerms = shuffleArray([...terms]);
    setQuizQuestions(shuffledTerms.slice(0, TOTAL_QUESTIONS));
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizStatus("active");
  };

  // 3. Handle user's answer
  const handleAnswer = (selectedOption) => {
    const correctAnswer = quizQuestions[currentQuestionIndex].english_term;
    if (selectedOption === correctAnswer) {
      setScore((prevScore) => prevScore + 1);
    }

    // Move to the next question or finish
    const nextQuestionIndex = currentQuestionIndex + 1;
    if (nextQuestionIndex < TOTAL_QUESTIONS) {
      setCurrentQuestionIndex(nextQuestionIndex);
    } else {
      setQuizStatus("finished");
    }
  };

  // 4. Handle retry
  const handleRetry = () => {
    setupQuiz(allTerms); // Re-setup the quiz
  };

  // 5. Conditional Rendering Logic
  const renderContent = () => {
    if (quizStatus === "loading") {
      return (
        <div className="loading-text">
          {error ? `Алдаа: ${error}` : "Ачааллаж байна..."}
        </div>
      );
    }

    if (quizStatus === "active") {
      return (
        <Quiz
          question={quizQuestions[currentQuestionIndex]}
          allTerms={allTerms}
          onAnswer={handleAnswer}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={TOTAL_QUESTIONS}
        />
      );
    }

    if (quizStatus === "finished") {
      return (
        <Scoreboard
          score={score}
          totalQuestions={TOTAL_QUESTIONS}
          onRetry={handleRetry}
        />
      );
    }
  };

  return (
    <div className="quiz-container">
      <h1>Геодезийн Шалгалт</h1>
      {renderContent()}
    </div>
  );
}

export default App;
