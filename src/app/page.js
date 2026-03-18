"use client";

import React, { useState, useEffect } from "react";
import GameBoard from "./components/GameBoard";
import ScoreBoard from "./components/ScoreBoard";
import DifficultySelector from "./components/DifficultySelector";

import { GiCardJoker } from "react-icons/gi";
import { FaAppleAlt, FaLemon, FaHeart, FaStar, FaGem, FaBolt, FaLeaf, FaMoon } from "react-icons/fa";

const allIcons = [
  { icon: FaLemon, color: "#facc15" },   
  { icon: FaStar, color: "#f97316" },  
  { icon: FaHeart, color: "#ec4899" },   
  { icon: FaAppleAlt, color: "#ef4444" },
  { icon: FaGem, color: "#a855f7" },     
  { icon: FaBolt, color: "#3b82f6" },   
  { icon: FaLeaf, color: "#22c55e" },    
  { icon: FaMoon, color: "#9ca3af" },    
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function Home() {
  const [difficulty, setDifficulty] = useState("easy");
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(0);

  const getPairs = () => {
    if (difficulty === "easy") return 4;
    if (difficulty === "medium") return 6;
    return 8;
  };

  const createCards = () => {
    const selected = allIcons.slice(0, getPairs());

    const paired = selected.flatMap((item, index) => [
      { id: index * 2, ...item, pairId: index },
      { id: index * 2 + 1, ...item, pairId: index },
    ]);

    return shuffleArray(paired);
  };

  useEffect(() => {
    setCards(createCards());
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTimer(0);
  }, [difficulty]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [a, b] = flippedCards;
      const first = cards.find((c) => c.id === a);
      const second = cards.find((c) => c.id === b);

      setMoves((m) => m + 1);

      if (first.pairId === second.pairId) {
        setMatchedCards((prev) => [...prev, a, b]);
        setFlippedCards([]);
      } else {
        setTimeout(() => setFlippedCards([]), 800);
      }
    }
  }, [flippedCards]);

  const handleCardFlip = (id) => {
    if (flippedCards.length < 2 && !flippedCards.includes(id)) {
      setFlippedCards((prev) => [...prev, id]);
    }
  };

  const resetGame = () => {
    setCards(createCards());
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTimer(0);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">

      <h1 className="text-4xl font-bold mb-4 text-white flex items-center gap-2">
        <GiCardJoker className="text-yellow-300" />
        <span className="text-yellow-400,">Memory</span> Card
      </h1>

      <DifficultySelector
        difficulty={difficulty}
        setDifficulty={setDifficulty}
      />

      <ScoreBoard
        moves={moves}
        matchedCount={matchedCards.length / 2}
        totalPairs={getPairs()}
        timer={timer}
        onReset={resetGame}
      />

      <div className="bg-white/5 p-6 rounded-2xl shadow-2xl border border-white/10">
        <GameBoard
          cards={cards}
          flippedCards={flippedCards}
          matchedCards={matchedCards}
          onFlip={handleCardFlip}
        />
      </div>
    </div>
  );
}