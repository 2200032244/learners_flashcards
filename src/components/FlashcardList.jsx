import React from "react";

export default function FlashcardList({ cards, setCards }) {
  function remove(idx) {
    const copy = cards.slice();
    copy.splice(idx, 1);
    setCards(copy);
  }

  return (
    <div>
      <h2>Your Cards</h2>
      {cards.length === 0 && <p>No cards yet. Create some!</p>}
      <ul>
        {cards.map((c, i) => (
          <li key={i}>
            <strong>{c.question}</strong>
            <p>{c.answer}</p>
            <button onClick={() => remove(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
