import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateCard({ setCards }) {
  const [q, setQ] = useState("");
  const [a, setA] = useState("");
  const nav = useNavigate();

  function submit(e) {
    e.preventDefault();
    setCards(prev => [...prev, { question: q, answer: a }]);
    nav("/");
  }

  return (
    <div>
      <h2>Create Card</h2>
      <form onSubmit={submit}>
        <div>
          <label>Question</label><br/>
          <input value={q} onChange={e => setQ(e.target.value)} required />
        </div>
        <div>
          <label>Answer</label><br/>
          <input value={a} onChange={e => setA(e.target.value)} required />
        </div>
        <button type="submit">Add Card</button>
      </form>
    </div>
  );
}
