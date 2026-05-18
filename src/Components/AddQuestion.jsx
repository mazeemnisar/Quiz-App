import React, { useState } from "react";

const AddQuestion = ({ addQuestion, closeForm }) => {
  const [question, setQuestion] = useState("");

  const [options, setOptions] = useState(["", "", "", ""]);

  const [answer, setAnswer] = useState(0);

  const Option = (index, value) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const saveQuestion = () => {
    if (!question.trim()) return;

    const newQuestion = {
      question,

      options,

      correctAnswer: answer,
    };

    addQuestion(newQuestion);

    setQuestion("");

    setOptions(["", "", "", ""]);

    setAnswer(0);

    closeForm();
  };
  return (
    <>
      <div className="form">
        <h2>Add a question</h2>

        <div className="input">
          <label>Question</label>

          <input
            type="text"
            placeholder="Enter the question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
        </div>

        <div className="input">
          <label>Answer Options[Select the Correct One]</label>

          {options.map((option, index) => (
            <div className="option" key={index}>
              <input
                type="radio"
                name="options"
                onChange={() => setAnswer(index)}
              />

              <input
                type="text"
                placeholder={`Option ${index + 1}`}
                value={option}
                onChange={(e) => Option(index, e.target.value)}
              />
            </div>
          ))}
        </div>

        <div className="buttons">
          <button className="cancel" onClick={closeForm}>
            Cancel
          </button>

          <button className="save" onClick={saveQuestion}>
            Save Question
          </button>
        </div>
      </div>
    </>
  );
};

export default AddQuestion;
