/** The hero background: a quiet grid with small dots on its corners. Nothing moves. */
const AnimatedGridBackground = () => (
  <div className="absolute inset-0 overflow-hidden">
    {/* Base gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />

    {/* Dots */}
    <div
      className="absolute inset-0 opacity-30"
      style={{
        backgroundImage: 'radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
        backgroundPosition: '25px 25px',
      }}
    />

    {/* Lines */}
    <div
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage: 'linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)',
        backgroundSize: '100px 100px',
      }}
    />

    {/* Keeps the text easy to read */}
    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/60" />
  </div>
);

export default AnimatedGridBackground;
