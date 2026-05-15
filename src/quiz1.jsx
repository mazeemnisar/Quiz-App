// // QuizPlay.jsx

// import React, { useState } from "react";
// import "../styles/QuizPlay.css";

// const QuizPlay = ({
//   questions,
//   exitQuiz,
// }) => {

//   const [currentQuestion, setCurrentQuestion] =
//     useState(0);

//   const [selectedAnswers, setSelectedAnswers] =
//     useState([]);

//   const [showResult, setShowResult] =
//     useState(false);

//   const [checked, setChecked] =
//     useState(false);

//   const currentQuiz =
//     questions[currentQuestion];

//   const handleAnswer = (option) => {

//     if (checked) return;

//     const updated = [...selectedAnswers];

//     updated[currentQuestion] = option;

//     setSelectedAnswers(updated);

//     setChecked(true);
//   };

//   const nextQuestion = () => {

//     setCurrentQuestion(
//       currentQuestion + 1
//     );

//     setChecked(false);
//   };

//   const previousQuestion = () => {

//     setCurrentQuestion(
//       currentQuestion - 1
//     );

//     setChecked(false);
//   };

//   const calculateScore = () => {

//     let score = 0;

//     questions.forEach((question, index) => {

//       if (
//         selectedAnswers[index] ===
//         question.correctAnswer
//       ) {
//         score++;
//       }
//     });

//     return score;
//   };

//   if (showResult) {
//     return (
//       <div className="result-box">

//         <h1>Your Score</h1>

//         <h2>
//           {calculateScore()} /{" "}
//           {questions.length}
//         </h2>

//         <button
//           className="exit-btn"
//           onClick={exitQuiz}
//         >
//           Exit Quiz
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="quiz-play">

//       {/* Top */}
//       <div className="quiz-top">

//         <p>
//           Question{" "}
//           {currentQuestion + 1} of{" "}
//           {questions.length}
//         </p>

//         <button
//           className="exit"
//           onClick={exitQuiz}
//         >
//           Exit
//         </button>
//       </div>

//       {/* Progress */}
//       <div className="progress-bar">

//         <div
//           className="progress"
//           style={{
//             width: `${
//               ((currentQuestion + 1) /
//                 questions.length) *
//               100
//             }%`,
//           }}
//         ></div>
//       </div>

//       {/* Quiz Box */}
//       <div className="quiz-box">

//         <h2>
//           {currentQuiz.question}
//         </h2>

//         <div className="options">

//           {currentQuiz.options.map(
//             (option, index) => {

//               const isCorrect =
//                 option ===
//                 currentQuiz.correctAnswer;

//               const isSelected =
//                 selectedAnswers[
//                   currentQuestion
//                 ] === option;

//               return (
//                 <button
//                   key={index}
//                   className={`option-btn
//                   ${
//                     checked &&
//                     isCorrect
//                       ? "correct"
//                       : ""
//                   }
//                   ${
//                     checked &&
//                     isSelected &&
//                     !isCorrect
//                       ? "wrong"
//                       : ""
//                   }
//                 `}
//                   onClick={() =>
//                     handleAnswer(option)
//                   }
//                 >
//                   {option}

//                   {/* Correct Tick */}
//                   {checked &&
//                     isCorrect && (
//                       <span>
//                         ✓
//                       </span>
//                     )}

//                   {/* Wrong Cross */}
//                   {checked &&
//                     isSelected &&
//                     !isCorrect && (
//                       <span>
//                         ✕
//                       </span>
//                     )}
//                 </button>
//               );
//             }
//           )}
//         </div>

//         {/* Navigation */}
//         <div className="navigation">

//           {currentQuestion > 0 && (
//             <button
//               className="nav-btn"
//               onClick={
//                 previousQuestion
//               }
//             >
//               Previous
//             </button>
//           )}

//           {currentQuestion <
//           questions.length - 1 ? (
//             <button
//               className="nav-btn"
//               onClick={nextQuestion}
//             >
//               Next
//             </button>
//           ) : (
//             <button
//               className="result-btn"
//               onClick={() =>
//                 setShowResult(true)
//               }
//             >
//               See Results
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default QuizPlay;





// import React, { useState } from "react";
// const StartQuiz = ({
//   questions,
//   exitQuiz,
// }) => {

//   const [currentQuestion, setCurrentQuestion] =
//     useState(0);

//   const [selectedAnswers, setSelectedAnswers] =
//     useState([]);

//   const [showResult, setShowResult] =
//     useState(false);

//   const handleAnswer = (option) => {

//     const updated = [...selectedAnswers];

//     updated[currentQuestion] = option;

//     setSelectedAnswers(updated);
//   };

//   const nextQuestion = () => {

//     if (
//       currentQuestion <questions.length - 1
//     ) {
//       setCurrentQuestion(
//         currentQuestion + 1
//       );
//     }
//   };

//   const previousQuestion = () => {

//     if (currentQuestion > 0) {
//       setCurrentQuestion(
//         currentQuestion - 1
//       );
//     }
//   };

//   const calculateScore = () => {

//     let score = 0;

//     questions.forEach((question, index) => {

//       if (
//         selectedAnswers[index] ===
//         question.correctAnswer
//       ) {
//         score++;
//       }
//     });

//     return score;
//   };

//   if (showResult) {
//     return (
//       <div className="result-box">

//         <h1>
//           Your Score:
//         </h1>

//         <h2>
//           {calculateScore()} / {questions.length}
//         </h2>

//         <button
//           className="exit-btn"
//           onClick={exitQuiz}
//         >
//           Exit Quiz
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="quiz-play">

//       {/* Top */}
//       <div className="quiz-top">

//         <p>
//           Question {currentQuestion + 1} of{" "}
//           {questions.length}
//         </p>

//         <button
//           className="exit"
//           onClick={exitQuiz}
//         >
//           Exit
//         </button>
//       </div>

//       {/* Progress */}
//       <div className="progress-bar">

//         <div
//           className="progress"
//           style={{
//             width: `${
//               ((currentQuestion + 1) /
//                 questions.length) *
//               100
//             }%`,
//           }}
//         ></div>
//       </div>

//       {/* Quiz Box */}
//       <div className="quiz-box">

//         <h2>
//           {
//             questions[currentQuestion]
//               .question
//           }
//         </h2>

//         <div className="options">

//           {questions[
//             currentQuestion
//           ].options.map(
//             (option, index) => (

//               <button
//                 key={index}
//                 className={`option-btn ${
//                   selectedAnswers[
//                     currentQuestion
//                   ] === option
//                     ? "selected"
//                     : ""
//                 }`}
//                 onClick={() =>
//                   handleAnswer(option)
//                 }
//               >
//                 {option}
//               </button>
//             )
//           )}
//         </div>

//         {/* Bottom Buttons */}
//         <div className="navigation">

//           {currentQuestion > 0 && (
//             <button
//               className="nav-btn"
//               onClick={
//                 previousQuestion
//               }
//             >
//               Previous
//             </button>
//           )}

//           {currentQuestion <
//           questions.length - 1 ? (
//             <button
//               className="nav-btn"
//               onClick={nextQuestion}
//             >
//               Next
//             </button>
//           ) : (
//             <button
//               className="result-btn"
//               onClick={() =>
//                 setShowResult(true)
//               }
//             >
//               See Results
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StartQuiz;





// import React, { useEffect, useState } from "react";
// import "../App.css";

// import Questionlist from "./Questionlist";
// import AddQuestion from "./AddQuestion";
// import QuizPlay from "./QuizPlay";

// const Quiz = () => {

//   const [questions, setQuestions] =
//     useState(() => {
//       const saved =
//         localStorage.getItem(
//           "questions"
//         );

//       return saved
//         ? JSON.parse(saved)
//         : [];
//     });

//   const [showForm, setShowForm] =
//     useState(false);

//   const [startQuiz, setStartQuiz] =
//     useState(false);

//   useEffect(() => {

//     localStorage.setItem(
//       "questions",
//       JSON.stringify(questions)
//     );
//   }, [questions]);

//   const addQuestion = (
//     newQuestion
//   ) => {

//     setQuestions([
//       ...questions,
//       newQuestion,
//     ]);

//     setShowForm(false);
//   };

//   // Show Quiz Component
//   if (startQuiz) {
//     return (
//       <QuizPlay
//         questions={questions}
//         exitQuiz={() =>
//           setStartQuiz(false)
//         }
//       />
//     );
//   }

//   return (
//     <>
//       <div className="add">

//         <h1 className="h1">
//           Quiz App
//         </h1>

//         <p className="p">
//           Add your own questions,
//           then take the quiz.
//         </p>

//         <div>

//           <button
//             className="btn1"
//             onClick={() =>
//               setShowForm(true)
//             }
//           >
//             ➕ Add Question
//           </button>

//           <button
//             className="btn2"
//             onClick={() =>
//               setStartQuiz(true)
//             }
//           >
//             ▶ Start Quiz
//           </button>
//         </div>
//       </div>

//       {showForm && (
//         <AddQuestion
//           addQuestion={addQuestion}
//           closeForm={() =>
//             setShowForm(false)
//           }
//         />
//       )}

//       <Questionlist
//         questions={questions}
//       />
//     </>
//   );
// };

// export default Quiz;




// StartQuiz.jsx

// import React, { useState } from "react";

// const StartQuiz = ({
//   questions,
//   exitQuiz,
//   finishQuiz,
// }) => {

//   const [currentQuestion, setCurrentQuestion] =
//     useState(0);

//   const [selectedAnswers, setSelectedAnswers] =
//     useState([]);

//   const [checked, setChecked] =
//     useState(false);

//   const currentQuiz =
//     questions[currentQuestion];

//   // Select Answer
//   const handleAnswer = (option) => {

//     if (checked) return;

//     const updated = [...selectedAnswers];

//     updated[currentQuestion] = option;

//     setSelectedAnswers(updated);

//     setChecked(true);
//   };

//   // Next Question
//   const nextQuestion = () => {

//     setCurrentQuestion(
//       currentQuestion + 1
//     );

//     setChecked(false);
//   };

//   // Previous Question
//   const previousQuestion = () => {

//     setCurrentQuestion(
//       currentQuestion - 1
//     );

//     setChecked(false);
//   };

//   // Calculate Score
//   const calculateScore = () => {

//     let score = 0;

//     questions.forEach((question, index) => {

//       if (
//         selectedAnswers[index] ===
//         question.correctAnswer
//       ) {
//         score++;
//       }
//     });

//     return score;
//   };

//   return (
//     <div className="quiz-play">

//       {/* Top */}
//       <div className="quiz-top">

//         <p>
//           Question{" "}
//           {currentQuestion + 1} of{" "}
//           {questions.length}
//         </p>

//         <button
//           className="exit"
//           onClick={exitQuiz}
//         >
//           Exit
//         </button>
//       </div>

//       {/* Progress */}
//       <div className="progress-bar">

//         <div
//           className="progress"
//           style={{
//             width: `${
//               ((currentQuestion + 1) /
//                 questions.length) *
//               100
//             }%`,
//           }}
//         ></div>
//       </div>

//       {/* Quiz Box */}
//       <div className="quiz-box">

//         <h2>
//           {currentQuiz.question}
//         </h2>

//         <div className="options">

//           {currentQuiz.options.map(
//             (option, index) => {

//               const isCorrect =
//                 option ===
//                 currentQuiz.correctAnswer;

//               const isSelected =
//                 selectedAnswers[
//                   currentQuestion
//                 ] === option;

//               return (
//                 <button
//                   key={index}
//                   className={`option-btn
//                   ${
//                     checked &&
//                     isCorrect
//                       ? "correct"
//                       : ""
//                   }
//                   ${
//                     checked &&
//                     isSelected &&
//                     !isCorrect
//                       ? "wrong"
//                       : ""
//                   }
//                 `}
//                   onClick={() =>
//                     handleAnswer(option)
//                   }
//                 >
//                   {option}

//                   {/* Tick */}
//                   {checked &&
//                     isCorrect && (
//                       <span>✓</span>
//                     )}

//                   {/* Cross */}
//                   {checked &&
//                     isSelected &&
//                     !isCorrect && (
//                       <span>✕</span>
//                     )}
//                 </button>
//               );
//             }
//           )}
//         </div>

//         {/* Navigation */}
//         <div className="navigation">

//           {currentQuestion > 0 && (
//             <button
//               className="nav-btn"
//               onClick={
//                 previousQuestion
//               }
//             >
//               Previous
//             </button>
//           )}

//           {currentQuestion <
//           questions.length - 1 ? (

//             <button
//               className="nav-btn"
//               onClick={nextQuestion}
//             >
//               Next
//             </button>

//           ) : (

//             <button
//               className="result-btn"
//               onClick={() =>
//                 finishQuiz(
//                   calculateScore()
//                 )
//               }
//             >
//               See Results
//             </button>

//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StartQuiz;


// // Result.jsx

// import React from "react";

// const Result = ({
//   score,
//   totalQuestions,
//   retakeQuiz,
//   backToHome,
// }) => {

//   const percentage = Math.round(
//     (score / totalQuestions) * 100
//   );

//   return (
//     <div className="result-container">

//       <div className="result-card">

//         {/* Trophy */}
//         <div className="trophy">
//           🏆
//         </div>

//         {/* Message */}
//         <h1 className="title">
//           {percentage >= 70
//             ? "Great job!"
//             : percentage >= 40
//             ? "Good effort."
//             : "Keep practicing."}
//         </h1>

//         {/* Score */}
//         <h2 className="score">
//           {score}
//           <span>/{totalQuestions}</span>
//         </h2>

//         {/* Percentage */}
//         <p className="percentage">
//           {percentage}% correct
//         </p>

//         {/* Buttons */}
//         <div className="result-buttons">

//           <button
//             className="retake-btn"
//             onClick={retakeQuiz}
//           >
//             Retake quiz
//           </button>

//           <button
//             className="home-btn"
//             onClick={backToHome}
//           >
//             Back to home
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Result;
