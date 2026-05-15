import React from 'react'

const Questionlist = ({questions}) => {
  return (
    <div>
       <div className="questions">

       <div className="top">

         <h2>Your Questions</h2>

         <div className="count">
           {questions.length}
         </div>
       </div>

       {questions.length === 0 ? (
        <div className="question">
          No questions yet. Add your first one to get started.
        </div>
      ) : (
        <div className="question1">

           {questions.map((item, index) => (
            <div
              className="question2"
              key={index}
            >
              {index + 1}. {item.question}

              

            </div>
          ))}
        </div>
      )}
    </div>
    </div>
  )
}

export default Questionlist
