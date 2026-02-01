import { useState } from "react";
import FloatingHearts from "./FloatingHearts";
import loveImg from "../assets/images/love.jpeg";

export default function Hero({ onNext }) {
  const [clickCount, setClickCount] = useState(0);
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });
  const [imgPos, setImgPos] = useState({ x: 0, y: 0 });

  const getRandomOffset = () => ({
    x: Math.floor(Math.random() * 180 - 90),
    y: Math.floor(Math.random() * 120 - 60),
  });

  const handleClick = () => {
    if (clickCount < 5) {
      const move = getRandomOffset();

      // Button moves normally
      setBtnPos(move);

      // Image moves in opposite direction
      setImgPos({ x: -move.x, y: -move.y });

      setClickCount((prev) => prev + 1);
    } else {
      onNext();
    }
  };

  return (
    <section
      className="relative min-h-screen overflow-hidden
                 flex flex-col items-center justify-center text-center
                 bg-gradient-to-br from-pink-100 via-rose-100 to-pink-200 px-6"
    >
      {/* Floating hearts */}
      <FloatingHearts />

      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col items-center gap-8 max-w-xl">
        <h1 className="text-5xl md:text-6xl font-extrabold text-rose-700">
          Happy Birthday 💖
        </h1>

        <p className="text-lg md:text-xl text-gray-700">
          Today is not just special… <br />
          it’s the day <span className="font-semibold text-rose-600">you</span>{" "}
          came into this world 🌸
        </p>

        {/* IMAGE CONTAINER (FIXED SIZE, NO SCROLL) */}
        <div
          style={{
            transform: `translate(${imgPos.x}px, ${imgPos.y}px)`,
          }}
          className="transition-all duration-500"
        >
          <img
            src={loveImg}
            alt="Memory"
            className="h-[320px] w-auto object-contain
                       rounded-3xl shadow-2xl"
          />
        </div>

        {/* BUTTON AREA */}
        <div className="relative h-[90px] flex items-center justify-center">
          <button
            onClick={handleClick}
            style={{
              transform: `translate(${btnPos.x}px, ${btnPos.y}px)`,
            }}
            className="bg-rose-600 text-white px-10 py-4 rounded-full
                       text-lg font-semibold shadow-xl
                       transition-all duration-300 hover:scale-110"
          >
            {clickCount < 5 ? "Catch me Mayude.!!! 😜" : "Okay… you win Darling 💝"}
          </button>
        </div>
      </div>

      {/* Soft glow */}
      <div
        className="absolute bottom-[-140px] w-[520px] h-[520px]
                   bg-pink-300/30 blur-3xl rounded-full"
      />
    </section>
  );
}
