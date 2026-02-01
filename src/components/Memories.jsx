import img1 from "../assets/images/1.jpeg";
import img2 from "../assets/images/2.jpeg";
import img3 from "../assets/images/3.jpeg";
import img4 from "../assets/images/4.jpeg";
import img5 from "../assets/images/5.jpeg";
import img6 from "../assets/images/6.jpeg";
import img7 from "../assets/images/7.jpeg";

import loveMusic from "../assets/music/love.mp3";
import { useEffect, useRef } from "react";

import HeartRain from "./HeartRain";

const row1 = [
  { src: img1, rotate: "-rotate-6" },
  { src: img2, rotate: "rotate-4" },
  { src: img3, rotate: "-rotate-3" },
  { src: img4, rotate: "rotate-6" },
];

const row2 = [
  { src: img5, rotate: "-rotate-4" },
  { src: img6, rotate: "rotate-3" },
  { src: img7, rotate: "-rotate-6" },
];

export default function Memories({ onNext }) {
  const audioRef = useRef(null);

  // 🎵 Start music safely after first interaction
  useEffect(() => {
    const playMusic = () => {
      if (audioRef.current) {
        audioRef.current.volume = 0.5;
        audioRef.current.play().catch(() => {});
        window.removeEventListener("click", playMusic);
      }
    };

    window.addEventListener("click", playMusic);

    return () => {
      window.removeEventListener("click", playMusic);
    };
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-100 px-6 py-20 overflow-hidden">

      {/* 🎵 Background Music */}
      

      {/* ❤️ Falling hearts */}
      <HeartRain />

      {/* 🔝 Content layer */}
      <div className="relative z-10">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-rose-600 mb-4">
          Our Beautiful Memories 💞
        </h2>

        <p className="text-center text-gray-600 mb-20 max-w-xl mx-auto">
          Little moments, big feelings — every picture here holds a piece of my heart ❤️
        </p>

        {/* 🎶 Music hint */}
        <p className="text-center text-sm text-rose-400 italic mb-16">
          🎶 A little music, just for us…
        </p>

        {/* ROW 1 — 4 images */}
        <div className="grid grid-cols-4 gap-10 max-w-7xl mx-auto mb-20">
          {row1.map((img, i) => (
            <div
              key={i}
              className={`w-[260px] mx-auto bg-white p-4 rounded-3xl shadow-2xl
                          transform ${img.rotate}
                          hover:rotate-0 hover:scale-110 transition duration-700`}
            >
              <img
                src={img.src}
                alt="memory"
                className="w-full h-[220px] object-contain rounded-2xl"
              />
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center mb-20">
          <span className="h-px w-24 bg-rose-300"></span>
          <span className="mx-4 text-rose-500 text-xl">❤️</span>
          <span className="h-px w-24 bg-rose-300"></span>
        </div>

        {/* ROW 2 — 3 images */}
        <div className="grid grid-cols-3 gap-14 max-w-5xl mx-auto">
          {row2.map((img, i) => (
            <div
              key={i}
              className={`w-[260px] mx-auto bg-white p-4 rounded-3xl shadow-2xl
                          transform ${img.rotate}
                          hover:rotate-0 hover:scale-110 transition duration-700`}
            >
              <img
                src={img.src}
                alt="memory"
                className="w-full h-[240px] object-contain rounded-2xl"
              />
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="text-center mt-28 pb-20">
          <button
            onClick={onNext}
            className="bg-rose-600 text-white px-12 py-4 rounded-full text-lg font-semibold
                       shadow-xl hover:bg-rose-700 hover:scale-110 transition"
          >
            Read something special 💌
          </button>
        </div>

      </div>
    </section>
  );
}
