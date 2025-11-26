import React from "react";
import { Link } from "react-router-dom";
import { FaDownload, FaStar } from "react-icons/fa";

const GameCard = ({ game }) => {
  return (
    <div className="bg-gray-900 text-white rounded-2xl overflow-hidden shadow-lg hover:shadow-yellow-400/50 transition-shadow duration-300">
      <div className="relative overflow-hidden">
        <img
          src={game.coverPhoto}
          alt={game.title}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded">
          {game.category}
        </div>
      </div>

      <div className="p-4 flex flex-col gap-2">
        <h2 className="text-lg md:text-xl font-extrabold text-yellow-400 truncate">
          {game.title}
        </h2>

        <div className="flex items-center gap-2 text-sm text-gray-300">
          <FaStar className="text-yellow-400" />
          <span>{game.ratings}</span>
        </div>

        <div className="flex justify-between items-center mt-2">
          <Link
            to={`/game/${game.id}`}
            className="text-sm bg-yellow-400 text-black px-3 py-1 rounded-lg hover:bg-yellow-500 transition"
          >
            View Details
          </Link>

          <button className="text-white bg-gray-700 p-2 rounded-lg hover:bg-gray-600 transition">
            <FaDownload />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
