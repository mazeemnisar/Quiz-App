import React, { useState, useEffect } from "react";

import "../App.css";

import Questionlist from "./Questionlist";
import AddQuestion from "./AddQuestion";
import StartQuiz from "./StartQuiz";

const Quiz = () => {
  const [questions, setQuestions] = useState(() => {
    const savedQuestions = localStorage.getItem("questions");
    return savedQuestions ? JSON.parse(savedQuestions) : [];
  });

  const [showForm, setShowForm] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  useEffect(() => {
    localStorage.setItem("questions", JSON.stringify(questions));
  }, [questions]);

  const addQuestion = (newQuestion) => {
    setQuestions([...questions, newQuestion]);

    setShowForm(false);
  };

  const startQuiz = () => {
    setQuizStarted(true);
  };
  const clearQuestions = () => {
    setQuestions([]);

    localStorage.removeItem("questions");
  };
  if (quizStarted) {
    return (
      <StartQuiz questions={questions} exitQuiz={() => setQuizStarted(false)} />
    );
  }

  return (
    <>
      <div className="add">
        <h1 className="h1">Quiz App</h1>

        <p className="p">Add your own questions,then take the quiz.</p>

        <div>
          <button className="btn1" onClick={() => setShowForm(true)}>
            Add Question
          </button>

          <button className="btn2" onClick={startQuiz}>
            Start Quiz
          </button>
          {questions.length > 0 && (
            <button className="clear-btn" onClick={clearQuestions}>
               Clear all
            </button>
          )}
        </div>
      </div>

      {showForm && (
        <AddQuestion
          addQuestion={addQuestion}
          closeForm={() => setShowForm(false)}
        />
      )}

      <Questionlist questions={questions} />
    </>
  );
};

export default Quiz;
