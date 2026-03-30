export default function YellowGradient() {
  return (
    <div 
      className="absolute inset-0 pointer-events-none" 
      style={{
        zIndex: -1,
        background: `radial-gradient(ellipse 100% 80% at 100% 100%, rgba(255, 153, 0, 0.15) 0%, rgba(255, 153, 0, 0.05) 40%, transparent 70%),
                    radial-gradient(ellipse 120% 90% at 85% 95%, rgba(255, 140, 0, 0.1) 0%, transparent 55%),
                    radial-gradient(ellipse 80% 65% at 95% 85%, rgba(255, 120, 50, 0.12) 0%, transparent 50%),
                    radial-gradient(ellipse 60% 50% at 70% 100%, rgba(255, 160, 0, 0.08) 0%, transparent 45%)`
      }}
    />
  );
}
