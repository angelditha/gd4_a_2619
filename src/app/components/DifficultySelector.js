import React from "react";

function DifficultySelector({ difficulty, setDifficulty }) {
  return (
    <div className="flex gap-3 mb-4">
      {["easy", "medium", "hard"].map((level) => (
        <button
          key={level}
          onClick={() => setDifficulty(level)}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition shadow-md
          ${
            difficulty === level
              ? "bg-yellow-400 text-black scale-105"
              : "bg-white/10 text-white hover:bg-white/20"
          }`}
        >
          {level === "easy" && "😊 Easy (4)"}
          {level === "medium" && "😐 Medium (6)"}
          {level === "hard" && "💣 Hard (8)"}
        </button>
      ))}
    </div>
  );
}

export default DifficultySelector;