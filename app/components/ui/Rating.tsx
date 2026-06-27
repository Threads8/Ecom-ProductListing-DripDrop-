import { Star } from 'lucide-react';

interface RatingProps {
  value: number;
  count?: number;
  size?: 'sm' | 'md';
}

const Rating: React.FC<RatingProps> = ({ value, count, size = 'sm' }) => {
  const starSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <div className="flex items-center gap-1.5" aria-label={`Rating: ${value} out of 5 stars${count ? `, ${count} reviews` : ''}`}>
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`${starSize} ${
              i < Math.round(value)
                ? 'text-amber-400 fill-amber-400'
                : 'text-gray-200 fill-gray-200'
            }`}
          />
        ))}
      </div>
      <span className={`${textSize} font-medium text-gray-500`}>
        {value.toFixed(1)}
        {count !== undefined && (
          <span className="text-gray-400 ml-0.5">({count})</span>
        )}
      </span>
    </div>
  );
};

export default Rating;