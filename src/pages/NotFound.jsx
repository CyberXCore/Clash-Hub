import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <div className="relative flex flex-col items-center justify-center h-screen bg-gradient-to-b from-black via-gray-900 to-gray-950 text-white overflow-hidden">
      
      {/* bg image */}
      <img
        src="https://i.ibb.co/DPb0DZGF/pubg-banner-2560-x-1440-background-mkjqexv25wrvf0m0.webp"
        alt="404 Background"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      {/* main 404 */}
      <motion.h1
        className="text-8xl md:text-[10rem] font-extrabold text-yellow-400 z-10"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: [1, 1.15, 1], opacity: 1, rotate: [0, -2, 2, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
      >
        404
      </motion.h1>

      {/* subtitle */}
      <motion.p
        className="text-xl md:text-2xl text-gray-300 mt-4 z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        This page doesn’t exist — maybe it respawned elsewhere 🎮
      </motion.p>

      {/* home button */}
      <motion.div
        className="mt-8 z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <Link
          to="/"
          className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-full hover:bg-yellow-300 transition transform hover:scale-105"
        >
          Back to Home
        </Link>
      </motion.div>

      {/* floating dots */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
              scale: 0.4,
            }}
            animate={{
              y: [Math.random() * window.innerHeight, -10],
              opacity: [0, 1, 0],
              scale: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default NotFound;
