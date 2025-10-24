
import React from 'react';
import { StarIcon } from './icons';

interface RatingProps {
  rating: number;
  totalStars?: number;
  className?: string;
}

const Rating: React.FC<RatingProps> = ({ rating, totalStars = 5, className }) => {
  return (
    <div className={`flex items-center ${className}`}>
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        return (
          <StarIcon
            key={index}
            className={`w-4 h-4 ${rating >= starValue ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
            filled={rating >= starValue}
          />
        );
      })}
    </div>
  );
};

export default Rating;
