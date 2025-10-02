import React from 'react';

interface AJLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  animated?: boolean;
}

export function AJLogo({ size = 'md', showText = true, className = '', animated = true }: AJLogoProps) {
  const dimensions = {
    sm: { width: 32, height: 32, textSize: 'text-xs' },
    md: { width: 40, height: 40, textSize: 'text-sm' },
    lg: { width: 48, height: 48, textSize: 'text-base' },
    xl: { width: 64, height: 64, textSize: 'text-lg' }
  };

  const { width, height, textSize } = dimensions[size];

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className="relative group">
        <svg 
          width={width} 
          height={height} 
          viewBox="0 0 120 120" 
          className={`transition-all duration-500 ${animated ? 'group-hover:drop-shadow-[0_0_12px_rgba(0,212,255,0.8)] group-hover:scale-110' : ''}`}
        >
          {/* Background circle with gradient */}
          <defs>
            <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(0,212,255,0.1)" />
              <stop offset="50%" stopColor="rgba(16,185,129,0.1)" />
              <stop offset="100%" stopColor="rgba(139,92,246,0.1)" />
            </linearGradient>
            <linearGradient id="letterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d4ff" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Background circle */}
          <circle
            cx="60"
            cy="60"
            r="55"
            fill="url(#bgGradient)"
            stroke="rgba(0,212,255,0.2)"
            strokeWidth="1"
            className={animated ? "group-hover:stroke-[rgba(0,212,255,0.5)] transition-all duration-500" : ""}
          />
          
          {/* Modern "A" character */}
          <path
            d="M35 85 L35 50 C35 35, 45 25, 60 25 C75 25, 85 35, 85 50 L85 85 M35 65 L85 65"
            fill="none"
            stroke="url(#letterGradient)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
            className={animated ? "group-hover:stroke-width-8 transition-all duration-300" : ""}
          />
          
          {/* Modern "J" character */}
          <path
            d="M75 30 L75 70 C75 80, 65 90, 55 90 C45 90, 35 80, 35 70"
            fill="none"
            stroke="white"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
            className={animated ? "group-hover:stroke-width-6 transition-all duration-300" : ""}
          />
          
          {/* Connecting dot for "J" */}
          <circle
            cx="75"
            cy="20"
            r="4"
            fill="white"
            filter="url(#glow)"
            className={animated ? "group-hover:r-5 transition-all duration-300" : ""}
          />
          
          {/* Decorative elements */}
          <circle
            cx="95"
            cy="25"
            r="3"
            fill="#00d4ff"
            opacity="0.7"
            className={animated ? "group-hover:opacity-100 transition-opacity duration-300" : ""}
          />
          <circle
            cx="25"
            cy="95"
            r="2"
            fill="#10b981"
            opacity="0.7"
            className={animated ? "group-hover:opacity-100 transition-opacity duration-300" : ""}
          />
          
          {/* Tech-inspired geometric accent */}
          <path
            d="M90 85 L95 80 L100 85 L95 90 Z"
            fill="#8b5cf6"
            opacity="0.6"
            className={animated ? "group-hover:opacity-100 transition-opacity duration-300" : ""}
          />
        </svg>
        
        {/* Enhanced glow effect on hover */}
        {animated && (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff] to-[#10b981] opacity-0 group-hover:opacity-30 rounded-full blur-2xl transition-opacity duration-500"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6] to-[#00d4ff] opacity-0 group-hover:opacity-20 rounded-full blur-3xl transition-opacity duration-700"></div>
          </>
        )}
      </div>
      
      {showText && (
        <div className="flex flex-col">
          <span className={`${textSize === 'text-lg' ? 'text-xl' : textSize} font-bold bg-gradient-to-r from-[#00d4ff] via-[#10b981] to-[#8b5cf6] bg-clip-text text-transparent ${animated ? 'group-hover:from-[#8b5cf6] group-hover:via-[#00d4ff] group-hover:to-[#10b981] transition-all duration-500' : ''}`}>
            A.J
          </span>
          <span className={`text-gray-300 ${textSize} -mt-1 tracking-wider ${animated ? 'group-hover:text-gray-200 transition-colors duration-300' : ''}`}>
            TECHNOLOGIES
          </span>
        </div>
      )}
    </div>
  );
}