import React from 'react';

interface BadgeProps {
  text: string;
  variant?: 'hot' | 'sale' | 'new' | 'out';
  className?: string;
}

const variantStyles: Record<string, string> = {
  hot: 'bg-gray-950 text-white',
  sale: 'bg-red-600 text-white',
  new: 'border border-gray-950 text-gray-950 bg-white',
  out: 'bg-gray-400 text-white',
};

const Badge: React.FC<BadgeProps> = ({ text, variant = 'hot', className = '' }) => {
  return (
    <span
      className={`
        absolute top-3 left-3 z-10
        inline-flex items-center
        px-3 py-1
        text-[10px] font-bold uppercase tracking-widest
        rounded-full
        ${variantStyles[variant] || variantStyles.hot}
        ${className}
      `}
    >
      {text}
    </span>
  );
};

export default Badge;