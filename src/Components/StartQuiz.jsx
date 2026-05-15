import React, { useState } from "react";
import Result from "./Result";

const StartQuiz = ({ questions, exitQuiz }) => {
  const [question, setquestion] = useState(0);

  const [Answers, setAnswers] = useState([]);

  const [result, setresult] = useState(false);

  const quiz = questions[question];

  const Answer = (option) => {
    const updated = [...Answers];

    updated[question] = option;

    setAnswers(updated);
  };

  const next = () => {
    setquestion(question + 1);
  };

  const previous = () => {
    setquestion(question - 1);
  };

  const Score = () => {
    let score = 0;

    questions.forEach((item, index) => {
      if (Answers[index] === item.correctAnswer) {
        score++;
      }
    });

    return score;
  };

  if (result) {
    return (
      <Result
        score={Score()}
        totalQuestions={questions.length}
        exitQuiz={exitQuiz}
        retakeQuiz={() => {
          setresult(false);

          setquestion(0);

          setAnswers([]);
        }}
      />
    );
  }

  return (
    <div className="quiz">
      <div className="quiz1">
        <p>
          Question {question + 1} of {questions.length}
        </p>

        <button className="btn0" onClick={exitQuiz}>
          Exit
        </button>
      </div>

      <div className="quiz2">
        <h2>{quiz?.question}</h2>

        <div className="options">
          {quiz?.options.map((option, index) => {
            const select = Answers[question] === option;

            return (
              <button
                key={index}
                className={`btn7 ${select ? "selected" : ""}`}
                onClick={() => Answer(option)}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="nav">
          {question > 0 && (
            <button className="btn5" onClick={previous}>
              Previous
            </button>
          )}

          {question < questions.length - 1 ? (
            <button className="btn5" onClick={next}>
              Next
            </button>
          ) : (
            <button className="btn6" onClick={() => setresult(true)}>
              See Results
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default StartQuiz;
