import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faStar } from "@fortawesome/free-solid-svg-icons";
import gamesData from "../data/games.json";

const MotionLink = motion(Link);

const AllGames = () => {
  const [games, setGames] = useState([]);

  useEffect(() => {
    setGames(gamesData);
  }, []);

  return (
    <div className="bg-gray-950 text-white min-h-screen">
      {/* Banner */}
      <section className="relative h-[50vh] w-full overflow-hidden">
        <img
          src="https://i.ibb.co.com/4ngNfcXT/Helldivers-2-Cover.webp"
          alt="banner"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold text-yellow-400 drop-shadow uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            All Games
          </motion.h1>
          <motion.p
            className="text-gray-300 mt-3 text-lg max-w-2xl"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Explore our collection of trending and high-rated games.
          </motion.p>
        </div>
      </section>

      {/* Games Card */}
      <section className="py-20 px-6 bg-gradient-to-b from-gray-900 via-gray-800 to-black">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-yellow-400 drop-shadow">
            Explore All Games
          </h2>
          <hr className="border-t border-yellow-400 opacity-70 mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {games.map((game, idx) => (
              <MotionLink
                key={game.id}
                to={`/game/${game.id}`}
                className="group relative bg-gray-900/80 rounded-xl overflow-hidden border border-gray-700 transition duration-300"
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.03, boxShadow: "0 0 15px rgba(250,204,21,0.4)" }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={game.coverPhoto}
                    alt={game.title}
                    className="h-52 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded shadow">
                    {game.category}
                  </div>
                </div>
                <div className="p-3 flex flex-col gap-1 text-left">
                  <h3 className="text-lg font-bold text-yellow-400 group-hover:text-yellow-300 transition">
                    {game.title}
                  </h3>
                  <p className="text-gray-400 text-xs line-clamp-2">{game.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-yellow-500 font-semibold flex items-center gap-1 text-sm">
                      <FontAwesomeIcon icon={faStar} /> {game.ratings}
                    </span>
                    <FontAwesomeIcon
                      icon={faDownload}
                      className="text-gray-700 hover:text-yellow-500 cursor-pointer transition"
                    />
                  </div>
                </div>
              </MotionLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AllGames;
