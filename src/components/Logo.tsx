import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showText = true, onClick }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  };

  const iconSizes = {
    sm: 18,
    md: 24,
    lg: 36,
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl',
  };

  return (
    <div 
      className={`flex items-center gap-2.5 cursor-pointer select-none group`}
      onClick={onClick}
    >
      {/* Mint rounded square icon container with heart, checkmark, and bar chart elements */}
      <div className={`${sizeClasses[size]} bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-center justify-center relative shadow-sm group-hover:shadow-md transition-all duration-300 overflow-hidden`}>
        {/* Background decorative bars */}
        <div className="absolute bottom-1.5 left-1.5 right-1.5 flex items-end justify-between px-1 opacity-40">
          <div className="w-1.5 h-3 bg-amber-400 rounded-t-sm"></div>
          <div className="w-1.5 h-5 bg-cyan-400 rounded-t-sm"></div>
          <div className="w-1.5 h-4 bg-rose-400 rounded-t-sm"></div>
        </div>

        {/* Heart shape with checkmark */}
        <div className="relative z-10 flex items-center justify-center -top-1">
          <svg 
            width={iconSizes[size]} 
            height={iconSizes[size]} 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="transform group-hover:scale-105 transition-transform duration-300 drop-shadow-xs"
          >
            <path 
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" 
              fill="currentColor"
              className="text-rose-500"
            />
            <path 
              d="M9 12l2 2 4-4" 
              stroke="white" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
          </svg>
        </div>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className={`${textSizes[size]} font-extrabold tracking-tight bg-gradient-to-r from-emerald-600 via-teal-600 to-rose-500 bg-clip-text text-transparent`}>
            Health<span className="text-rose-500">Habits</span>
          </span>
          {size === 'lg' && (
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium tracking-wide">
              Build Better Habits. Live Healthier.
            </span>
          )}
        </div>
      )}
    </div>
  );
};
