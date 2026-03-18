import React from "react";
import { FaClock, FaMousePointer, FaCheck, FaSyncAlt, FaRedo } from "react-icons/fa";

function ScoreBoard({ moves, matchedCount, totalPairs, timer, onReset }) {
  const isGameComplete = matchedCount === totalPairs;

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="text-center mb-6">
      <div className="flex justify-center gap-4 mb-4">
        <div className="bg-white/10 px-4 py-2 rounded-xl w-24">
          <p className="text-xs text-white/60 flex items-center justify-center gap-1">
            <FaClock /> Waktu
          </p>
          <p className="text-lg font-bold text-white">
            {formatTime(timer)}
          </p>
        </div>

        <div className="bg-white/10 px-4 py-2 rounded-xl w-24">
          <p className="text-xs text-white/60 flex items-center justify-center gap-1">
            <FaMousePointer /> Percobaan
          </p>
          <p className="text-lg font-bold text-white">{moves}</p>
        </div>

        <div className="bg-white/10 px-4 py-2 rounded-xl w-24">
          <p className="text-xs text-white/60 flex items-center justify-center gap-1">
            <FaCheck /> Ditemukan
          </p>
          <p className="text-lg font-bold text-white">
            {matchedCount}/{totalPairs}
          </p>
        </div>
      </div>

      {isGameComplete && (
        <div className="mb-3 px-4 py-2 rounded-xl 
        bg-yellow-400/20 border border-yellow-300/40 
        backdrop-blur-sm shadow-md">
          
          <p className="font-bold text-yellow-300 text-center animate-pulse">
            🎉 Selamat! Selesai dalam waktu {formatTime(timer)} dengan {moves} percobaan!
          </p>

        </div>
      )}

      <button
        onClick={onReset}
        className="px-6 py-2 bg-yellow-400 text-black font-bold rounded-full 
        hover:bg-yellow-300 transition shadow-lg flex items-center gap-2 mx-auto"
      >
        {isGameComplete ? <FaRedo /> : <FaSyncAlt />}
        {isGameComplete ? "Main Lagi" : "Acak Ulang"}
      </button>
    </div>
  );
}

export default ScoreBoard;