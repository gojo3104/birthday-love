import { useEffect, useState } from "react";

const letters = [
  "From the moment you entered my life, everything felt warmer, calmer, and brighter ✨",
  "You turn ordinary days into beautiful memories, just by being you 💕",
  "You are my safe place, my happiness, and the reason I smile even on the hardest days 🌷",
  "Loving you feels natural, peaceful, and incredibly special 💖",
  "Happy Birthday, my love 🎂💫 This little journey is just a glimpse of how much you mean to me ❤️",
];

export default function LoveLetter({ onNext }) {
  const [index, setIndex] = useState(0);

  // 🎶 Increase music volume on final card
  useEffect(() => {
    const audio = document.querySelector("audio");
    if (audio && index === letters.length - 1) {
      audio.volume = Math.min(1, audio.volume + 0.25);
    }
  }, [index]);

  const handleNext = () => {
    if (index < letters.length - 1) {
      setIndex((prev) => prev + 1);
    } else {
      onNext();
    }
  };

  return (
    <div style={styles.page}>
      {/* 💗 Glow layers */}
      <div style={styles.heartGlow} />
      <div style={styles.candleGlow} />

      {/* 💌 Card */}
      <div key={index} style={styles.card} className="slide-in">
        <p style={styles.text}>{letters[index]}</p>

        <div style={styles.counter}>
          {index + 1} / {letters.length}
        </div>

        <button style={styles.button} onClick={handleNext}>
          {index === letters.length - 1 ? "Final Surprise 🎉" : "Next 💖"}
        </button>
      </div>

      {/* ✨ Scoped animations */}
      <style>{`
        .slide-in {
          animation: slideIn 0.7s ease forwards;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(80px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.35; }
          50% { transform: scale(1.15); opacity: 0.55; }
        }

        @keyframes flicker {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 0.45; }
        }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    background:
      "radial-gradient(circle at top, #ffd1dc, #ffe4e9, #ffc1cc)",
    overflow: "hidden",
  },
  heartGlow: {
    position: "absolute",
    width: "520px",
    height: "520px",
    background: "rgba(255,105,180,0.35)",
    borderRadius: "50%",
    filter: "blur(120px)",
    animation: "pulse 4s ease-in-out infinite",
  },
  candleGlow: {
    position: "absolute",
    width: "520px",
    height: "300px",
    background: "rgba(255,190,120,0.35)",
    filter: "blur(100px)",
    animation: "flicker 3s ease-in-out infinite",
  },
  card: {
    position: "relative",
    zIndex: 2,
    background: "rgba(255,255,255,0.95)",
    borderRadius: "28px",
    padding: "3.5rem 3rem",
    maxWidth: "520px",
    width: "90%",
    textAlign: "center",
    boxShadow: "0 40px 120px rgba(0,0,0,0.18)",
  },
  text: {
    fontSize: "1.5rem",
    lineHeight: "1.8",
    color: "#333",
    marginBottom: "2rem",
    fontFamily: "serif",
  },
  counter: {
    fontSize: "0.9rem",
    color: "#888",
    marginBottom: "1.5rem",
  },
  button: {
    background: "#e11d48",
    color: "white",
    border: "none",
    borderRadius: "999px",
    padding: "0.9rem 2.5rem",
    fontSize: "1.1rem",
    fontWeight: "600",
    cursor: "pointer",
  },
};
