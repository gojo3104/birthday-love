import { useEffect, useRef, useState } from "react";
import Hero from "./components/Hero";
import Memories from "./components/Memories";
import LoveLetter from "./components/LoveLetter";
import Surprise from "./components/Surprise";
import FloatingHearts from "./components/FloatingHearts";

// 🎶 IMPORT MUSIC CORRECTLY (VERY IMPORTANT)
import loveMusic from "./assets/music/love.mp3";

function App() {
  const [step, setStep] = useState(0);
  const audioRef = useRef(null);

  // ▶️ Start music on first user interaction
  useEffect(() => {
    const startMusic = () => {
      if (audioRef.current) {
        audioRef.current.volume = 0.4;
        audioRef.current.play().catch(() => {});
      }
      window.removeEventListener("click", startMusic);
    };

    window.addEventListener("click", startMusic);
    return () => window.removeEventListener("click", startMusic);
  }, []);

  return (
    <>
      {/* 🎶 BACKGROUND MUSIC */}
      <audio ref={audioRef} src={loveMusic} loop />

      {/* 💖 Global background effects */}
      <FloatingHearts />

      {/* 🧭 Pages */}
      {step === 0 && <Hero onNext={() => setStep(1)} />}

      {step === 1 && <Memories onNext={() => setStep(2)} />}

      {step === 2 && (
        <LoveLetter
          key="love-letter" // 🔥 force remount for animations
          onNext={() => setStep(3)}
        />
      )}

      {step === 3 && <Surprise />}
    </>
  );
}

export default App;
