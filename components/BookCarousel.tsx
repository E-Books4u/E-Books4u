import React, { useRef, useState, useEffect, useContext } from 'react';
import { Book } from '../types';
import { AppContext, Page } from '../context/AppContext';
import BookCard from './BookCard';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

interface BookCarouselProps {
  title: string;
  books: Book[];
  viewAllPage: Page;
}

const BookCarousel: React.FC<BookCarouselProps> = ({ title, books, viewAllPage }) => {
  const { navigateTo } = useContext(AppContext);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScrollability = () => {
    const el = scrollContainerRef.current;
    if (el) {
      // Check if there's content to scroll left
      setCanScrollLeft(el.scrollLeft > 0);
      // Check if there's content to scroll right, with a small tolerance
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      checkScrollability();
      el.addEventListener('scroll', checkScrollability);
      window.addEventListener('resize', checkScrollability);

      return () => {
        el.removeEventListener('scroll', checkScrollability);
        window.removeEventListener('resize', checkScrollability);
      };
    }
  }, [books]);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = el.clientWidth * 0.8;
      el.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (!books || books.length === 0) {
    return null;
  }

  return (
    <section>
      <div className="flex justify-between items-baseline mb-6">
        <h2 className="text-3xl font-bold">{title}</h2>
        <button
          onClick={() => navigateTo(viewAllPage)}
          className="rounded-full border border-primary-600 dark:border-primary-400 px-5 py-2 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:bg-primary-600 dark:hover:bg-primary-400 hover:text-white dark:hover:text-white transition-colors duration-300 whitespace-nowrap"
        >
          View All &rarr;
        </button>
      </div>
      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="flex space-x-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 scrollbar-hide -mx-4 px-4"
        >
          {books.map((book) => (
            <div
              key={book.id}
              className="snap-start flex-shrink-0 w-[calc(50%-0.75rem)] sm:w-[calc(33.33%-1rem)] lg:w-[calc(25%-1.125rem)]"
            >
              <BookCard book={book} />
            </div>
          ))}
        </div>
        
        {canScrollLeft && (
            <button
                onClick={() => scroll('left')}
                className="absolute top-1/2 -translate-y-1/2 -left-4 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition z-10 hidden sm:block"
                aria-label="Scroll left"
            >
                <ChevronLeftIcon className="w-6 h-6" />
            </button>
        )}
        {canScrollRight && (
             <button
                onClick={() => scroll('right')}
                className="absolute top-1/2 -translate-y-1/2 -right-4 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition z-10 hidden sm:block"
                aria-label="Scroll right"
            >
                <ChevronRightIcon className="w-6 h-6" />
            </button>
        )}
      </div>
    </section>
  );
};

export default BookCarousel;