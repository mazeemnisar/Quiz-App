import React from "react";

const Result = ({
  score,
  totalQuestions,
  exitQuiz,
  retakeQuiz,
}) => {

  const percentage = Math.round(
    (score / totalQuestions) * 100
  );

  return (
    <div className="result">    

      <h1 className="title">

        {percentage >= 70
          ? "Great job!"
          : percentage >= 40
          ? "Good effort."
          : "Keep practicing."}
      </h1>

      <h2 className="score">

        {score}

        <span>
          /{totalQuestions}
        </span>
      </h2>

      <p className="percent">
        {percentage}% correct
      </p>

      <div className="result1">

        <button
          className="btn8"
          onClick={retakeQuiz}
        >
          Retake Quiz
        </button>

        <button
          className="exit-btn"
          onClick={exitQuiz}
        >
          Exit Quiz
        </button>
      </div>
    </div>
  );
};

export default Result;