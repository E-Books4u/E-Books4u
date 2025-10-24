import React, { useContext, useState, useEffect } from 'react';
import { AppContext, Page } from '../context/AppContext';
import { books, reviews } from '../data/mockData';
import Rating from '../components/Rating';
import BookCarousel from '../components/BookCarousel';
import { HeartIcon, ShoppingCartIcon, ChevronLeftIcon, ChevronRightIcon, StarIcon, HeadphonesIcon, AmazonIcon } from '../components/icons';
import { Review } from '../types';

interface BookDetailPageProps {
  bookId: number;
}

const ReviewCard: React.FC<{ review: Review }> = ({ review }) => (
    <article className="flex space-x-4 border-b border-gray-200 dark:border-gray-700 pb-8 last:border-b-0">
        <img src={review.avatar} alt={review.author} className="h-12 w-12 rounded-full" />
        <div className="flex-1">
            <div className="flex items-center mb-1">
                <Rating rating={review.rating} />
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white">{review.title}</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                By {review.author} on {new Date(review.date).toLocaleDateString()}
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{review.text}</p>
        </div>
    </article>
);


const BookDetailPage: React.FC<BookDetailPageProps> = ({ bookId }) => {
  const { navigateTo, addToCart, addToWishlist, removeFromWishlist, isBookInWishlist } = useContext(AppContext);
  const book = books.find(b => b.id === bookId);

  const [allImages, setAllImages] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [newRating, setNewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    if (book) {
        const images = [book.coverImage, ...(book.gallery || [])];
        setAllImages(images);
        setCurrentIndex(0);
    }
  }, [book]);
  
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newRating === 0 || !reviewText.trim()) {
        alert('Please provide a rating and a review message.');
        return;
    }
    // Mock submission logic
    setReviewSubmitted(true);
    // In a real app, you'd send this data to a server.
  };

  if (!book) {
    return <div className="text-center py-20">Book not found. <button onClick={() => navigateTo(Page.SHOP)} className="text-primary-500">Go back to shop</button></div>;
  }
  
  const inWishlist = isBookInWishlist(book.id);
  const handleWishlistClick = () => {
      if(inWishlist) {
          removeFromWishlist(book.id);
      } else {
          addToWishlist(book);
      }
  };

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? allImages.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
      const isLastSlide = currentIndex === allImages.length - 1;
      const newIndex = isLastSlide ? 0 : currentIndex + 1;
      setCurrentIndex(newIndex);
  };

  const activeImage = allImages[currentIndex];
  const relatedBooks = books.filter(b => b.category === book.category && b.id !== book.id).slice(0, 8);
  const bookReviews = reviews.filter(r => r.bookId === book.id);

  return (
    <div className="space-y-16">
      {/* Breadcrumbs */}
      <nav className="text-sm">
        <ol className="list-none p-0 inline-flex">
          <li className="flex items-center">
            <button onClick={() => navigateTo(Page.HOME)} className="text-gray-500 hover:text-primary-500">Home</button>
            <span className="mx-2">/</span>
          </li>
          <li className="flex items-center">
            <button onClick={() => navigateTo(Page.SHOP)} className="text-gray-500 hover:text-primary-500">Shop</button>
            <span className="mx-2">/</span>
          </li>
          <li className="text-gray-800 dark:text-gray-300">{book.title}</li>
        </ol>
      </nav>

      {/* Main Product Info */}
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Image Gallery */}
         <div className="w-full flex flex-col gap-4">
            <div className="group relative aspect-[3/4] overflow-hidden rounded-lg shadow-2xl bg-gray-200 dark:bg-gray-700">
                <img src={activeImage} alt={book.title} className="w-full h-full object-cover object-center transition-transform duration-500" />
                {allImages.length > 1 && (
                    <>
                        <button onClick={goToPrevious} className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary-500 z-10" aria-label="Previous image">
                            <ChevronLeftIcon className="w-6 h-6" />
                        </button>
                        <button onClick={goToNext} className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary-500 z-10" aria-label="Next image">
                            <ChevronRightIcon className="w-6 h-6" />
                        </button>
                    </>
                )}
            </div>
            {allImages.length > 1 && (
                <div className="grid grid-cols-5 gap-4">
                    {allImages.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`aspect-[1/1] rounded-md overflow-hidden ring-2 ring-offset-2 dark:ring-offset-gray-900 transition focus:outline-none ${
                                currentIndex === index ? 'ring-primary-500' : 'ring-transparent'
                            }`}
                        >
                            <img src={image} alt={`${book.title} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>


        {/* Details */}
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">{book.title}</h1>
          <p className="mt-2 text-xl text-gray-600 dark:text-gray-300">by <span className="font-semibold">{book.author}</span></p>
          
          <div className="mt-4 flex items-center">
            <Rating rating={book.rating} />
            <span className="ml-3 text-sm text-gray-500 dark:text-gray-400">{book.reviewCount} reviews</span>
          </div>

          <div className="mt-6">
            <p className="text-3xl font-bold text-gray-900 dark:text-white">${book.price.toFixed(2)}</p>
            {book.originalPrice && (
              <p className="text-lg text-red-500 line-through">${book.originalPrice.toFixed(2)}</p>
            )}
          </div>

          {book.includesAudiobook && (
            <div className="mt-6 p-4 rounded-lg bg-primary-50 dark:bg-primary-900/50 border border-primary-200 dark:border-primary-800">
              <div className="flex items-center">
                <HeadphonesIcon className="w-10 h-10 text-primary-600 dark:text-primary-400 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-lg text-primary-800 dark:text-primary-200">Free Audiobook Included</h4>
                  <p className="text-sm text-primary-700 dark:text-primary-300">Purchase this eBook and get the full audio version at no extra cost.</p>
                </div>
              </div>
            </div>
          )}
          
          <p className="mt-6 text-base text-gray-700 dark:text-gray-300">{book.description}</p>

          <div className="mt-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button onClick={() => { addToCart(book); navigateTo(Page.CHECKOUT); }} className="flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-primary-600 border border-transparent rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 transition-transform transform hover:scale-105">
                      Buy E-Book Now
                  </button>
                  <button onClick={() => addToCart(book)} className="flex items-center justify-center px-8 py-3 text-base font-medium text-primary-600 dark:text-primary-400 bg-transparent border-2 border-primary-600 dark:border-primary-400 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/50 transition-colors">
                      <ShoppingCartIcon className="w-5 h-5 mr-2"/>
                      Add to Cart
                  </button>
              </div>

              {book.amazonLink && (
                  <div className="text-center pt-2">
                      <a href={book.amazonLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors group">
                          <AmazonIcon className="w-5 h-5 mr-2" />
                          <span className="group-hover:underline">Prefer a physical copy? Order from Amazon</span>
                      </a>
                  </div>
              )}

              <div className="flex justify-center pt-2">
                  <button onClick={handleWishlistClick} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors font-medium">
                      <HeartIcon filled={inWishlist} className={`w-5 h-5 ${inWishlist ? 'text-red-500' : ''}`} />
                      {inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                  </button>
              </div>
          </div>


          <div className="mt-8 border-t dark:border-gray-700 pt-6 space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p><span className="font-semibold text-gray-800 dark:text-gray-200">Category:</span> {book.category}</p>
              <p><span className="font-semibold text-gray-800 dark:text-gray-200">Pages:</span> {book.pages}</p>
              <p><span className="font-semibold text-gray-800 dark:text-gray-200">Format:</span> {book.format}</p>
              <p><span className="font-semibold text-gray-800 dark:text-gray-200">Published:</span> {book.publishedDate}</p>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="py-12 bg-gray-100 dark:bg-gray-800/50 rounded-lg">
        <h2 className="text-2xl font-bold text-center mb-6">Read a Sample</h2>
        <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-800 shadow-inner rounded leading-relaxed text-gray-600 dark:text-gray-400">
          <p>This is a simulated preview of the eBook. In a real application, a PDF viewer or a custom reader component would be embedded here to allow users to read the first few pages of the book before making a purchase. This feature is crucial for conversion and provides a better user experience.</p>
          <br/>
          <p>{book.description.substring(0, 300)}...</p>
        </div>
      </div>

      {/* User Reviews */}
        <div className="py-12">
            <h2 className="text-3xl font-bold mb-8">Reader Reviews</h2>
            
            <div className="mb-12 bg-gray-100 dark:bg-gray-800/50 p-6 sm:p-8 rounded-lg">
                {reviewSubmitted ? (
                    <div className="text-center">
                        <h3 className="text-2xl font-bold text-primary-600 dark:text-primary-400">Thank you!</h3>
                        <p className="mt-2 text-gray-600 dark:text-gray-300">Your review has been submitted.</p>
                    </div>
                ) : (
                    <form onSubmit={handleReviewSubmit} className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Write a Review</h3>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Rating</label>
                            <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, index) => {
                                    const ratingValue = index + 1;
                                    return (
                                        <button
                                            type="button"
                                            key={ratingValue}
                                            onClick={() => setNewRating(ratingValue)}
                                            onMouseEnter={() => setHoverRating(ratingValue)}
                                            onMouseLeave={() => setHoverRating(0)}
                                            className="focus:outline-none"
                                            aria-label={`Rate ${ratingValue} stars`}
                                        >
                                            {/* FIX: Removed unsupported `style` prop and used conditional `className` for coloring. */}
                                            <StarIcon
                                                className={`w-7 h-7 transition-colors ${ratingValue <= (hoverRating || newRating) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                                                filled={true}
                                            />
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        <div>
                           <label htmlFor="review-title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Review Title</label>
                            <input
                                type="text"
                                id="review-title"
                                value={reviewTitle}
                                onChange={(e) => setReviewTitle(e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm bg-white dark:bg-gray-700"
                                placeholder="e.g. A fantastic read!"
                            />
                        </div>
                         <div>
                           <label htmlFor="review-text" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Your Review</label>
                            <textarea
                                id="review-text"
                                value={reviewText}
                                onChange={(e) => setReviewText(e.target.value)}
                                rows={4}
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm bg-white dark:bg-gray-700"
                                placeholder="Share your thoughts..."
                            />
                        </div>
                        <div className="text-right">
                           <button type="submit" className="inline-flex justify-center rounded-md border border-transparent bg-primary-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800">
                                Submit Review
                            </button>
                        </div>
                    </form>
                )}
            </div>

            <div className="space-y-8">
                {bookReviews.length > 0 ? (
                    bookReviews.map(review => <ReviewCard key={review.id} review={review} />)
                ) : (
                    <p className="text-gray-500 dark:text-gray-400">No reviews yet. Be the first to review this book!</p>
                )}
            </div>
      </div>


      {/* Related eBooks */}
      {relatedBooks.length > 0 && (
        <BookCarousel title="You Might Also Like" books={relatedBooks} viewAllPage={Page.SHOP} />
      )}
    </div>
  );
};

export default BookDetailPage;