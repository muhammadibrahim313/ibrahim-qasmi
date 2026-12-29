/** The hero background: quiet dots and a soft light behind the portrait. Nothing moves.
    It starts 5rem higher, so it is behind the menu too. */
const AnimatedGridBackground = () => (
  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -top-20 overflow-hidden">
    <div className="absolute inset-0" style={{ background: 'radial-gradient(circle 36rem at 75% 50%, hsl(var(--primary) / 0.08), transparent)' }} />
    <div className="absolute inset-0 opacity-[0.16]" style={{ backgroundImage: 'radial-gradient(circle, hsl(var(--primary)) 1.2px, transparent 1.4px)', backgroundSize: '32px 32px' }} />
    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
  </div>
);

export default AnimatedGridBackground;
