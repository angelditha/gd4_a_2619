import React from "react";
import { FaQuestion } from "react-icons/fa";

function Card({ card, isFlipped, isMatched, onFlip }) {
  const handleClick = () => {
    if (!isFlipped && !isMatched) {
      onFlip(card.id);
    }
  };

  const isOpen = isFlipped || isMatched;
  const IconComponent = card.icon;

  return (
    <div
      className="w-20 h-20 perspective cursor-pointer"
      onClick={handleClick}
    >
      <div
        className={`card-inner ${isOpen ? "card-flipped" : ""}`}
      >
        {/* BACK (KARTU TERTUTUP) */}
        <div className="card-face card-back shadow-lg hover:scale-105 transition">
          <FaQuestion className="text-white/60 text-xl" />
        </div>

        {/* FRONT (KARTU TERBUKA) */}
        <div
          className={`card-face card-front shadow-md ${
            isMatched ? "ring-2 ring-green-400 opacity-70" : ""
          }`}
        >
          <span className="text-3xl animate-bounce-once">
            <IconComponent style={{ color: card.color }} />
          </span>
        </div>
      </div>
    </div>
  );
}

export default Card;