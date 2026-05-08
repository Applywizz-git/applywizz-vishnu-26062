/**
 * Animated power grid background — circuit traces with flowing current.
 */
export const PowerGridBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="amberLine" x1="0" x2="1">
            <stop offset="0" stopColor="hsl(38 92% 50%)" stopOpacity="0" />
            <stop offset="0.5" stopColor="hsl(38 92% 50%)" stopOpacity="0.7" />
            <stop offset="1" stopColor="hsl(38 92% 50%)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* horizontal traces */}
        {[120, 280, 460, 640, 820].map((y, i) => (
          <g key={y}>
            <line x1="0" x2="1600" y1={y} y2={y} stroke="hsl(var(--primary) / 0.15)" strokeWidth="1" />
            <line
              x1="0" x2="1600" y1={y} y2={y}
              stroke={i % 2 === 0 ? "hsl(var(--primary))" : "hsl(var(--active))"}
              strokeWidth="1.5"
              className="animate-flow"
              style={{ filter: `drop-shadow(0 0 4px ${i % 2 === 0 ? "hsl(var(--primary))" : "hsl(var(--active))"})` }}
              opacity="0.6"
            />
          </g>
        ))}

        {/* vertical drops with nodes */}
        {[200, 500, 850, 1200, 1450].map((x, i) => (
          <g key={x}>
            <line x1={x} x2={x} y1="0" y2="1000" stroke="hsl(var(--primary) / 0.1)" strokeWidth="1" />
            {[120, 280, 460, 640, 820].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="3"
                fill={i % 2 ? "hsl(var(--active))" : "hsl(var(--primary))"}
                opacity="0.7"
                style={{ filter: "drop-shadow(0 0 4px currentColor)" }}
              />
            ))}
          </g>
        ))}
      </svg>

      {/* vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background pointer-events-none" />
    </div>
  );
};
