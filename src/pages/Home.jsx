import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import gamesData from "../data/games.json";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faStar } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";

const MotionLink = motion(Link);

const Home = () => {
  const [topGames, setTopGames] = useState([]);

  useEffect(() => {
    const top = gamesData
      .sort((a, b) => parseFloat(b.ratings) - parseFloat(a.ratings))
      .slice(0, 5);
    setTopGames(top);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    toast.success("Thanks for subscribing!", {
      position: "top-right",
      autoClose: 3000,
      theme: "light",
    });
  };

  return (
    <div className="bg-gray-950 text-white">
      {/* Banner */}
      <section className="w-full h-[70vh] relative">
        <Swiper
          spaceBetween={30}
          centeredSlides
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          modules={[Autoplay, Pagination, Navigation]}
          className="h-[80vh]"
        >
          {[
            "https://i.ibb.co/DPb0DZGF/pubg-banner-2560-x-1440-background-mkjqexv25wrvf0m0.webp",
            "https://i.ibb.co.com/4ngNfcXT/Helldivers-2-Cover.webp",
            "https://i.ibb.co.com/jkSz5TSM/1399882.jpg",
          ].map((img, idx) => (
            <SwiperSlide key={idx}>
              <img src={img} alt={`banner-${idx}`} className="w-full h-full object-cover" />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Popular Games */}
      <section className="bg-gradient-to-b from-gray-900 via-gray-800 to-black py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-3xl font-extrabold mb-6 text-yellow-400 drop-shadow tracking-wide">
            Popular Games
          </h2>
          <hr className="border-t border-yellow-400 opacity-70 mb-8" />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {topGames.map((game, idx) => (
              <MotionLink
                key={game.id}
                to={`/game/${game.id}`}
                className="group relative bg-gray-900/80 rounded-2xl overflow-hidden border border-gray-700 transition-all duration-500"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 3,
                  rotateX: -3,
                  boxShadow: "0 0 25px rgba(250,204,21,0.4)",
                  background: "linear-gradient(135deg, rgba(250,204,21,0.1), rgba(255,255,255,0.05))",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
                  <div className="relative overflow-hidden">
                    <img
                      src={game.coverPhoto}
                      alt={game.title}
                      className="h-52 w-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-md shadow-md">
                      {game.category}
                    </div>
                  </div>
                  <div className="p-4 flex flex-col gap-2">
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
                </motion.div>
              </MotionLink>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-black py-24 px-6 text-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-yellow-300 rounded-full opacity-30 filter blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-32 -right-16 w-96 h-96 bg-red-400 rounded-full opacity-20 filter blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-orange-400 rounded-full opacity-25 filter blur-2xl -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg text-black">
            Join Our Gaming Newsletter
          </h2>
          <p className="mb-8 text-black text-lg md:text-xl drop-shadow">
            Get the latest updates, exclusive offers, and community news straight to your inbox.
          </p>
          <form className="flex flex-col md:flex-row justify-center items-center gap-4" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full md:w-auto flex-1 px-5 py-3 rounded-full bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-yellow-300 transition shadow-lg"
              required
            />
            <button className="px-8 py-3 rounded-full bg-black text-white font-bold hover:bg-gray-800 transition shadow-lg hover:scale-105">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
