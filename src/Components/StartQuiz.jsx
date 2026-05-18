import React, { useState } from "react";
import Result from "./Result";

const StartQuiz = ({ questions, exitQuiz }) => {
  const [question, setquestion] = useState(0);

  const [Answers, setAnswers] = useState([]);

  const [result, setresult] = useState(false);

  const [check, setcheck] = useState(false);

  const quiz = questions[question];

  const Answer = (option) => {
    const updated = [...Answers];

    updated[question] = option;

    setAnswers(updated);

    setcheck(true);
  };

  const next = () => {
    setquestion(question + 1);

    setcheck(false);
  };

  const previous = () => {
    setquestion(question - 1);

    setcheck(false);
  };

  const Score = () => {
    let score = 0;

    questions.forEach((item, index) => {
      if (Answers[index] === item.options[item.correctAnswer]) {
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

          setcheck(false);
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
            const isCorrect = index === quiz.correctAnswer;

           const isSelected = Answers[question] === option;

            return (
              <button
                key={index}
                className={`
                    btn7
                    ${check && isCorrect ? "right" : ""}
                    ${check && isSelected && !isCorrect ? "wrong" : ""}
                  `}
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
