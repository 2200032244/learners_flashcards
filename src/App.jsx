import { useState, useEffect } from "react";
import FlashcardList from "./components/FlashcardList";
import CreateCard from "./components/CreateCard";
import Quiz from "./components/Quiz";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./index.css";

export default function App() {
  const [cards, setCards] = useState([]);

  // load from localStorage (simple persistence)
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("cards") || "[]");
    setCards(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("cards", JSON.stringify(cards));
  }, [cards]);

  return (
    <BrowserRouter>
      <div className="app">
        <header>
          <h1>Learner’s Flashcards</h1>
          <nav>
            <Link to="/">Home</Link> | <Link to="/create">Create</Link> | <Link to="/quiz">Quiz</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<FlashcardList cards={cards} setCards={setCards} />} />
            <Route path="/create" element={<CreateCard setCards={setCards} />} />
            <Route path="/quiz" element={<Quiz cards={cards} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
