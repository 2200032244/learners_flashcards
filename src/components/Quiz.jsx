import React, { useState } from "react";

export default function Quiz({ cards }) {
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  if (cards.length === 0) return <p>Create cards first to use Quiz.</p>;

  function next() {
    setShowAnswer(false);
    setIndex(i => (i + 1) % cards.length);
  }

  return (
    <div>
      <h2>Quiz</h2>
      <div>
        <p><strong>Q:</strong> {cards[index].question}</p>
        {showAnswer ? <p><strong>A:</strong> {cards[index].answer}</p> : <button onClick={() => setShowAnswer(true)}>Show Answer</button>}
      </div>
      <button onClick={next}>Next</button>
    </div>
  );
}
