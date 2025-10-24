import React, { useContext } from 'react';
import { Book } from '../types';
import { AppContext, Page } from '../context/AppContext';
import Rating from './Rating';
import { ShoppingCartIcon, HeartIcon, HeadphonesIcon } from './icons';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const { navigateTo, addToCart, addToWishlist, removeFromWishlist, isBookInWishlist } = useContext(AppContext);
  const inWishlist = isBookInWishlist(book.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if(inWishlist) {
      removeFromWishlist(book.id);
    } else {
      addToWishlist(book);
    }
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-lg transition-shadow duration-300">
      <div className="aspect-w-3 aspect-h-4 bg-gray-200 dark:bg-gray-700 sm:aspect-none sm:h-72 cursor-pointer" onClick={() => navigateTo(Page.BOOK_DETAIL, book.id)}>
        <img
          src={book.coverImage}
          alt={book.title}
          className="h-full w-full object-cover object-center sm:h-full sm:w-full"
        />
      </div>
      <div className="flex flex-1 flex-col space-y-2 p-4">
        <h3 className="text-sm font-medium text-gray-900 dark:text-white">
          <button onClick={() => navigateTo(Page.BOOK_DETAIL, book.id)}>
            <span aria-hidden="true" className="absolute inset-0" />
            {book.title}
          </button>
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{book.author}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400 flex-1">{book.shortDescription}</p>
        <div className="flex flex-1 flex-col justify-end">
            <div className="flex items-center justify-between">
                <Rating rating={book.rating} />
                <span className="text-xs text-gray-500 dark:text-gray-400">({book.reviewCount} reviews)</span>
            </div>
            <div className="flex items-baseline text-gray-900 dark:text-white mt-2">
                <span className="text-lg font-semibold">${book.price.toFixed(2)}</span>
                {book.originalPrice && <span className="ml-2 text-sm text-gray-500 line-through">${book.originalPrice.toFixed(2)}</span>}
            </div>
        </div>
      </div>
      
      {book.includesAudiobook && (
        <div className="absolute top-2 left-2 bg-primary-600 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-md z-10">
          <HeadphonesIcon className="w-3 h-3" />
          <span>AUDIO</span>
        </div>
      )}

      <div className="absolute top-2 right-2 bg-slate-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md z-10">
        <span>EBOOK</span>
      </div>

      <div className="absolute top-10 right-2 z-10">
        <button onClick={handleWishlistClick} className="p-2 rounded-full bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors">
            <HeartIcon filled={inWishlist} className={`w-5 h-5 ${inWishlist ? 'text-red-500' : ''}`} />
        </button>
      </div>
       <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button 
            onClick={(e) => { e.stopPropagation(); addToCart(book); }} 
            className="p-3 rounded-full bg-primary-600 text-white shadow-lg hover:bg-primary-700 transition-colors"
            aria-label="Add to cart"
        >
            <ShoppingCartIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default BookCard;