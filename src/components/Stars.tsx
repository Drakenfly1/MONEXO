export function Stars() {
  return (
    <div className="stars" aria-hidden>
      {Array.from({ length: 185 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 37.17) % 100) + "%",
            top: ((i * i * 1.719) % 100) + "%",
            width: i % 13 ? 2 : 5,
            animationDelay: -i * 0.41 + "s",
          }}
        />
      ))}
    </div>
  );
}
