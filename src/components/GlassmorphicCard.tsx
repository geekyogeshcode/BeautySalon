import React from 'react';

interface GlassmorphicCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

const GlassmorphicCard: React.FC<GlassmorphicCardProps> = ({ 
  children, 
  className = '', 
  hover = true,
  onClick 
}) => {
  return (
    <div
      className={`
        relative backdrop-blur-lg bg-white/20 dark:bg-gray-800/20 
        border border-white/20 dark:border-gray-700/20 
        rounded-2xl shadow-lg
        ${hover ? 'hover:bg-white/30 dark:hover:bg-gray-800/30 hover:shadow-xl hover:scale-105 transition-all duration-300' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl"></div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default GlassmorphicCard;