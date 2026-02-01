export default function FloatingHearts() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <span
          key={i}
          className="absolute text-pink-400 opacity-70 animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 24 + 12}px`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}
