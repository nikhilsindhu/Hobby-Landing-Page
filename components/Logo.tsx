
import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  textColor?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({ 
  className = "", 
  size = 32, 
  showText = true,
  onClick
}) => {
  return (
    <div 
      className={`flex items-center gap-3 group cursor-pointer select-none ${className}`} 
      onClick={onClick}
    >
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full transform group-hover:rotate-[120deg] transition-transform duration-700 ease-in-out"
        >
          <defs>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Facet 1: Foundation (Navy) */}
          <path 
            d="M50 85L15 25H50V85Z" 
            fill="#002147" 
            className="transition-all duration-500 group-hover:opacity-80"
          />
          
          {/* Facet 2: Execution (Deep Blue) */}
          <path 
            d="M50 85L85 25H50V85Z" 
            fill="#003B8F" 
            className="transition-all duration-500"
          />

          {/* Facet 3: Frontier (Bright Blue Lip) */}
          <path 
            d="M15 25L50 45L85 25H15Z" 
            fill="#0052CC" 
            className="transition-all duration-500 group-hover:translate-y-[-2px]"
          />
          
          {/* Central Transform Point */}
          <circle 
            cx="50" cy="85" r="3" 
            fill="white" 
            filter="url(#glow)"
            className="animate-pulse"
          />
        </svg>
        
        {/* Subtle background glow behind the logo */}
        <div className="absolute inset-0 bg-blue-500/10 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-700"></div>
      </div>
      
      {showText && (
        <span className="text-xl font-black tracking-tighter transition-colors duration-300">
          <span className="text-[#002147]">NAB</span>
          <span className="text-[#0052CC]">LON</span>
        </span>
      )}
    </div>
  );
};
