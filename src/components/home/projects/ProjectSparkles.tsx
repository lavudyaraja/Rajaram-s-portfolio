// A seeded sequence keeps the server HTML and first browser render identical.
function createSparkles() {
  let seed = 42;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  return Array.from({ length: 80 }, (_, id) => ({
    id,
    x: random() * 100,
    y: random() * 100,
    radius: random() * 1.4 + 0.3,
    duration: (random() * 4 + 2).toFixed(1),
    delay: (random() * 5).toFixed(1),
  }));
}

const sparkles = createSparkles();

export default function ProjectSparkles({ maxOpacity = 0.65 }: { maxOpacity?: number }) {
  return (
    <svg aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <style>{`@keyframes project-sparkle{0%{opacity:.03}100%{opacity:1}}`}</style>
      <g opacity={maxOpacity}>
        {sparkles.map((sparkle) => (
          <circle
            key={sparkle.id}
            cx={`${sparkle.x}%`}
            cy={`${sparkle.y}%`}
            r={sparkle.radius}
            fill="#64748b"
            style={{ animation: `project-sparkle ${sparkle.duration}s ${sparkle.delay}s ease-in-out infinite alternate` }}
          />
        ))}
      </g>
    </svg>
  );
}
