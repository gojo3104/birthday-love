import { useRef, useState } from "react";
import ourVideo from "../assets/video/our-video.mp4";

export default function Surprise() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    setPlaying(true);

    // soften background music
    const audio = document.querySelector("audio");
    if (audio) audio.volume = 0.15;

    setTimeout(() => {
      videoRef.current?.play();
    }, 200);
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6
      bg-gradient-to-br from-pink-200 via-rose-100 to-pink-200"
    >
      {/* MAIN CARD */}
      <div className="w-full max-w-4xl bg-white rounded-3xl
        shadow-[0_30px_90px_rgba(0,0,0,0.25)]
        p-6 md:p-10 text-center"
      >
        <h1 className="text-4xl font-bold text-rose-700 mb-4">
          I Love You ❤️
        </h1>

        <p className="text-gray-600 mb-8">
          This website is temporary… but my love for you is forever ♾️
        </p>

        {/* VIDEO FRAME (VERTICAL SAFE) */}
        <div
          className="relative mx-auto rounded-2xl overflow-hidden
          bg-rose-100 shadow-inner"
          style={{
            width: "100%",
            maxWidth: "380px",
            aspectRatio: "9 / 16",
          }}
          onClick={!playing ? handlePlay : undefined}
        >
          <video
            ref={videoRef}
            src={ourVideo}
            className="w-full h-full object-contain"
            controls={playing}
          />

          {!playing && (
            <div className="absolute inset-0 flex flex-col items-center justify-center
              bg-black/40 backdrop-blur-sm cursor-pointer"
            >
              <span className="text-white text-lg mb-4">
                One last memory 💞
              </span>
              <span className="bg-white text-rose-600 px-6 py-3 rounded-full
                font-semibold shadow-lg hover:scale-105 transition"
              >
                Tap to play ▶
              </span>
            </div>
          )}
        </div>

        {playing && (
          <p className="mt-8 text-rose-600 text-lg animate-pulse">
            Forever us 💗
          </p>
        )}
      </div>
    </section>
  );
}
