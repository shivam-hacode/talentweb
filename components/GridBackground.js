export default function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: -1 }}>
      <div className="absolute inset-0 bg-[#030303]"></div>
      <svg className="absolute inset-0 w-full h-full" style={{ minHeight: '100vh', minWidth: '100vw' }} preserveAspectRatio="xMinYMin slice">
        <defs>
          <linearGradient id="heroGridFade" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.15"></stop>
            <stop offset="30%" stopColor="white" stopOpacity="0.4"></stop>
            <stop offset="60%" stopColor="white" stopOpacity="0.7"></stop>
            <stop offset="100%" stopColor="white" stopOpacity="1"></stop>
          </linearGradient>
          <mask id="heroGridMask">
            <rect width="100%" height="100%" fill="url(#heroGridFade)"></rect>
          </mask>
          <pattern id="dashedGrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255, 255, 255, 0.35)" strokeWidth="1" strokeDasharray="4 4"></path>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dashedGrid)" mask="url(#heroGridMask)"></rect>
        {[
          [192, 192, "rgba(255, 255, 255, 0.08)"],
          [96, 336, "rgba(255, 255, 255, 0.1)"],
          [240, 480, "rgba(255, 255, 255, 0.06)"],
          [48, 432, "rgba(255, 255, 255, 0.08)"],
          [336, 288, "rgba(255, 255, 255, 0.1)"],
          [144, 528, "rgba(255, 255, 255, 0.07)"],
          [1632, 48, "rgba(150, 100, 200, 0.14)"],
          [1872, 0, "rgba(145, 95, 195, 0.12)"],
          [1488, 144, "rgba(160, 110, 210, 0.16)"],
          [1776, 192, "rgba(140, 90, 190, 0.1)"],
          [2016, 96, "rgba(150, 100, 200, 0.08)"],
          [1344, 240, "rgba(145, 95, 195, 0.12)"],
          [1920, 288, "rgba(160, 110, 210, 0.08)"],
          [1392, 480, "rgba(255, 153, 0, 0.18)"],
          [1728, 432, "rgba(255, 140, 0, 0.16)"],
          [2016, 528, "rgba(255, 153, 0, 0.12)"],
          [1536, 576, "rgba(255, 140, 0, 0.2)"],
          [1872, 480, "rgba(255, 120, 50, 0.14)"],
          [1296, 624, "rgba(255, 153, 0, 0.18)"],
          [1680, 672, "rgba(255, 140, 0, 0.16)"],
          [1968, 624, "rgba(255, 153, 0, 0.12)"],
          [1440, 720, "rgba(255, 120, 50, 0.18)"],
          [1824, 768, "rgba(255, 140, 0, 0.14)"],
          [2112, 672, "rgba(255, 153, 0, 0.1)"],
          [1584, 816, "rgba(255, 140, 0, 0.14)"],
          [1920, 864, "rgba(255, 153, 0, 0.1)"]
        ].map(([x, y, fill], i) => (
          <rect
            key={i}
            x={x}
            y={y}
            width="48"
            height="48"
            fill={fill}
            className="animate-pulse-box"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </svg>

      <style>{`
        @keyframes pulseBox {
          0%, 100% { opacity: 0; transform: scale(0.95); }
          50% { opacity: 1; transform: scale(1); }
        }
        .animate-pulse-box {
          animation: pulseBox 4s ease-in-out infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
      `}</style>
      <div className="absolute inset-0" style={{
        background: `radial-gradient(ellipse 100% 80% at 100% 100%, rgba(255, 153, 0, 0.3) 0%, rgba(255, 153, 0, 0.12) 40%, transparent 70%),
                    radial-gradient(ellipse 120% 90% at 85% 95%, rgba(255, 140, 0, 0.22) 0%, transparent 55%),
                    radial-gradient(ellipse 80% 65% at 95% 85%, rgba(255, 120, 50, 0.25) 0%, transparent 50%),
                    radial-gradient(ellipse 60% 50% at 70% 100%, rgba(255, 160, 0, 0.15) 0%, transparent 45%)`
      }}></div>
      <div className="absolute inset-0" style={{
        background: `radial-gradient(ellipse 55% 45% at 92% 8%, rgba(150, 100, 200, 0.15) 0%, transparent 50%),
                    radial-gradient(ellipse 45% 35% at 100% 5%, rgba(140, 90, 190, 0.12) 0%, transparent 45%),
                    radial-gradient(ellipse 65% 55% at 85% 15%, rgba(130, 80, 180, 0.1) 0%, transparent 50%)`
      }}></div>
      <div className="absolute inset-0" style={{
        background: `radial-gradient(ellipse 60% 60% at 0% 0%, rgba(3, 3, 3, 0.8) 0%, transparent 50%)`
      }}></div>
    </div>
  );
}
