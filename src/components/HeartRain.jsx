import { useEffect, useRef } from "react";

export default function HeartRain() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const hearts = [];
    const heartCount = 40;

    for (let i = 0; i < heartCount; i++) {
      const heart = document.createElement("div");
      heart.innerText = "❤️";

      heart.style.position = "absolute";
      heart.style.left = Math.random() * window.innerWidth + "px"; // 🔥 FULL SCREEN
      heart.style.top = Math.random() * -100 + "px";
      heart.style.fontSize = 12 + Math.random() * 16 + "px";
      heart.style.opacity = "0.85";
      heart.style.pointerEvents = "none";

      container.appendChild(heart);

      hearts.push({
        el: heart,
        speed: 0.6 + Math.random() * 1.6,
      });
    }

    let frame;
    const animate = () => {
      hearts.forEach((h) => {
        const currentTop = parseFloat(h.el.style.top);
        h.el.style.top = currentTop + h.speed + "px";

        if (currentTop > window.innerHeight) {
          h.el.style.top = Math.random() * -100 + "px";
          h.el.style.left = Math.random() * window.innerWidth + "px"; // 🔥 RESET FULL WIDTH
        }
      });

      frame = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}
