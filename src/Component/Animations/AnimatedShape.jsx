import React from 'react';

export const AnimatedShape = ({ size = 300, type = 'circle' }) => {
  if (type === 'circle') {
    return (
      <div className="relative" style={{ width: size, height: size }}>
        <div className="absolute inset-0 animate-pulse-glow rounded-full border-2 border-[#0E6BA8]/30" />
        <div className="absolute inset-4 animate-rotate-slow rounded-full border border-[#EF1111]/20" 
             style={{ animation: 'rotate-slow 30s linear infinite reverse' }} />
        <div className="absolute inset-8 rounded-full bg-gradient-to-r from-[#0E6BA8]/10 to-[#EF1111]/10" />
      </div>
    );
  }

  if (type === 'grid') {
    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="absolute inset-0">
          <defs>
            <linearGradient id="grid-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0E6BA8" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#EF1111" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          {/* Grid lines */}
          {[...Array(6)].map((_, i) => (
            <g key={`v-${i}`}>
              <line
                x1={i * (size / 5)}
                y1="0"
                x2={i * (size / 5)}
                y2={size}
                stroke="url(#grid-grad)"
                strokeWidth="1"
                opacity="0.5"
                style={{ animation: `float ${8 + i}s ease-in-out infinite` }}
              />
            </g>
          ))}
          {[...Array(6)].map((_, i) => (
            <g key={`h-${i}`}>
              <line
                x1="0"
                y1={i * (size / 5)}
                x2={size}
                y2={i * (size / 5)}
                stroke="url(#grid-grad)"
                strokeWidth="1"
                opacity="0.5"
                style={{ animation: `float ${8 + i}s ease-in-out infinite reverse` }}
              />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return null;
};

export const GeometricBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-10 right-10 w-64 h-64 animate-float opacity-20">
        <AnimatedShape type="circle" size={200} />
      </div>
      <div className="absolute bottom-20 left-20 w-48 h-48 animate-bounce-slow opacity-20">
        <AnimatedShape type="grid" size={150} />
      </div>
      <div className="absolute top-1/3 left-1/4 w-32 h-32 animate-rotate-slow opacity-10"
           style={{ 
             borderRadius: '20% 80% 70% 30% / 30% 30% 70% 70%',
             background: 'linear-gradient(135deg, #0E6BA8, #EF1111)',
             animation: 'float 8s ease-in-out infinite'
           }} />
    </div>
  );
};

export const AnimatedCounter = ({ end, duration = 2000, label }) => {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / duration;
      
      if (progress < 1) {
        setCount(Math.floor(end * progress));
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration]);

  return (
    <div className="text-center animate-fade-in-up">
      <div className="text-4xl md:text-5xl font-bold text-[#EF1111] mb-2">
        {count}+
      </div>
      <p className="text-gray-600">{label}</p>
    </div>
  );
};
