import React from "react";
import { useParams, Navigate } from "react-router-dom";
import gamesData from "../data/games.json";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faStar, faGamepad } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

const GameDetails = ({ user }) => {
  const { id } = useParams();

  if (!user) return <Navigate to="/login" />;

  const game = gamesData.find((g) => g.id === id);
  if (!game) return <div>Game not found</div>;

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white overflow-hidden">
      {/* background particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl animate-pulse top-[-50px] left-[-50px]"></div>
        <div className="absolute w-80 h-80 bg-purple-500/15 rounded-full blur-3xl animate-pulse bottom-[-80px] right-[-80px]"></div>
        <div className="absolute w-60 h-60 bg-blue-400/10 rounded-full blur-2xl animate-pulse top-1/3 left-1/2 -translate-x-1/2"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center py-12 px-6">
        {/* title */}
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold text-yellow-400 drop-shadow-[0_0_40px_rgba(250,204,21,0.9)] text-center mb-10"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {game.title}
        </motion.h1>

        {/* main card */}
        <motion.div
          className="flex flex-col md:flex-row items-center gap-12 bg-gray-900/50 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-700 p-6 md:p-10 max-w-6xl w-full"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* cover image */}
          <motion.img
            src={game.coverPhoto}
            alt={game.title}
            className="w-full md:w-96 rounded-3xl shadow-2xl object-cover border border-gray-700 hover:scale-105 transition-transform duration-500"
            whileHover={{ scale: 1.05 }}
          />

          {/* info */}
          <motion.div
            className="flex-1 flex flex-col gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-gray-200 text-lg">{game.description}</p>

            {/* badges */}
            <div className="flex flex-wrap gap-3">
              <span className="flex items-center gap-1 px-3 py-1 bg-yellow-400/20 text-yellow-400 rounded-full font-semibold text-sm shadow-[0_0_15px_rgba(250,204,21,0.6)]">
                <FontAwesomeIcon icon={faStar} /> {game.ratings}
              </span>
              <span className="flex items-center gap-1 px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full font-semibold text-sm shadow-[0_0_15px_rgba(128,0,128,0.6)]">
                <FontAwesomeIcon icon={faGamepad} /> {game.category}
              </span>
              <span className="flex items-center gap-1 px-3 py-1 bg-gray-400/10 text-gray-300 rounded-full font-medium text-sm shadow-[0_0_5px_rgba(255,255,255,0.2)]">
                Developer: {game.developer}
              </span>
            </div>

            {/* download button */}
            <motion.a
              href={game.downloadLink}
              target="_blank"
              className="mt-4 inline-block px-6 py-3 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-black font-bold rounded-full shadow-2xl hover:shadow-yellow-500/50 hover:scale-105 transition-transform duration-300 text-center"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
            >
              <FontAwesomeIcon icon={faDownload} className="mr-2" />
              Download
            </motion.a>
          </motion.div>
        </motion.div>

        {/* divider */}
        <hr className="border-t-[1px] border-gray-700 mt-12 mb-6 w-full max-w-4xl mx-auto opacity-30" />
      </div>
    </div>
  );
};

export default GameDetails;
