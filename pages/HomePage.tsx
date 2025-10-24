import React, { useContext, useEffect, useRef } from 'react';
import { AppContext, Page } from '../context/AppContext';
import { books, blogPosts, testimonials } from '../data/mockData';
import BookCarousel from '../components/BookCarousel';
import BlogPostCard from '../components/BlogPostCard';
import { Testimonial } from '../types';
import { HeadphonesIcon, StarIcon, BookOpenIcon, ZapIcon } from '../components/icons';

const HomePage: React.FC = () => {
  const { navigateTo } = useContext(AppContext);
  const heroRef = useRef<HTMLDivElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current || !collageRef.current) return;
      
      const { clientX, clientY } = e;
      const { left, top, width, height } = heroRef.current.getBoundingClientRect();
      
      const x = (clientX - left - width / 2) / (width / 2);
      const y = (clientY - top - height / 2) / (height / 2);

      const parallaxFactor = 15; // How much the collage should move
      
      collageRef.current.style.transform = `translateX(${-x * parallaxFactor}px) translateY(${-y * parallaxFactor}px)`;
    };
    
    const heroElement = heroRef.current;
    heroElement?.addEventListener('mousemove', handleMouseMove);

    return () => {
      heroElement?.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const topSellingBooks = [...books].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 8);
  const recentlyAddedBooks = [...books].sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()).slice(0, 8);
  const featuredCategories = ['Fiction', 'Business', 'Self-Help', 'Tech', 'AI', 'Finance'];
  const recentBlogPosts = blogPosts.slice(0, 2);

  const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="flex flex-col rounded-lg shadow-lg overflow-hidden bg-white dark:bg-gray-800">
      <div className="flex-1 p-6 flex flex-col justify-between">
        <blockquote className="flex-1">
          <p className="text-lg text-gray-700 dark:text-gray-300">"{testimonial.text}"</p>
        </blockquote>
        <div className="mt-6 flex items-center">
          <div className="flex-shrink-0">
            <img className="h-10 w-10 rounded-full" src={testimonial.avatar} alt={testimonial.name} />
          </div>
          <div className="ml-4">
            <div className="text-base font-medium text-gray-900 dark:text-white">{testimonial.name}</div>
            <div className="text-base text-primary-600 dark:text-primary-400">{testimonial.role}</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Hero Section */}
      <section ref={heroRef} className="relative py-20 sm:py-32 overflow-hidden [perspective:1000px]">
        {/* Aurora Background */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 blur-3xl">
            <div 
                className="absolute top-0 -left-16 w-[56rem] h-[56rem] bg-primary-400/50 dark:bg-primary-800/40 rounded-full mix-blend-multiply animate-aurora"
            />
             <div 
                aria-hidden="true" 
                className="absolute top-1/4 right-0 w-[48rem] h-[48rem] bg-emerald-300/30 dark:bg-emerald-900/40 rounded-full mix-blend-multiply animate-radial-glow"
            />
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white opacity-0 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              Your Next Great Read is Waiting.
            </h1>
            <p className="mt-4 max-w-xl mx-auto lg:mx-0 text-lg text-gray-600 dark:text-gray-300 opacity-0 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
              Every eBook comes with a story. Many of ours also come with a free audiobook. Dive into a world of adventure, knowledge, and inspiration today.
            </p>
            <div className="mt-8 flex justify-center lg:justify-start opacity-0 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
              <button
                onClick={() => navigateTo(Page.SHOP)}
                className="px-8 py-3 text-lg font-semibold text-white bg-primary-600 rounded-lg shadow-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105 hover:animate-button-glow"
              >
                Explore The Collection
              </button>
            </div>
             <div className="mt-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-x-8 gap-y-3 opacity-0 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <StarIcon className="w-5 h-5 text-yellow-400" />
                    <span className="font-medium"><strong className="text-gray-800 dark:text-gray-200">4.9/5</strong> Rated by Readers</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <HeadphonesIcon className="w-5 h-5 text-primary-500" />
                    <span className="font-medium">With E-Books -&gt; Audio Book Free</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <ZapIcon className="w-5 h-5 text-emerald-500" />
                    <span className="font-medium">Instant Digital Download</span>
                </div>
            </div>
          </div>
          <div ref={collageRef} className="relative h-96 hidden lg:block transition-transform duration-300 ease-out">
            {topSellingBooks.slice(0, 5).map((book, index) => {
              const positions = [
                { top: '0%', left: '10%', z: 10, rotate: '-10deg' },
                { top: '15%', left: '50%', z: 20, rotate: '5deg' },
                { top: '5%', left: '80%', z: 10, rotate: '15deg' },
                { top: '50%', left: '25%', z: 30, rotate: '3deg' },
                { top: '45%', left: '70%', z: 20, rotate: '-8deg' },
              ];
              const animationDelays = ['0s', '1.5s', '0.5s', '2s', '1s'];

              return (
                <div
                  key={book.id}
                  className="absolute w-40 h-56 rounded-lg overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-110 hover:!rotate-0 [transform-style:preserve-3d] hover:translate-z-10"
                  style={{
                    top: positions[index].top,
                    left: positions[index].left,
                    zIndex: positions[index].z,
                    transform: `rotate(${positions[index].rotate})`,
                    animation: `float 6s ease-in-out infinite`,
                    animationDelay: animationDelays[index],
                  }}
                >
                  <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8">Featured Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {featuredCategories.map(category => (
            <button key={category} onClick={() => navigateTo(Page.SHOP)} className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center">
              <p className="font-semibold text-lg">{category}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Read & Listen USP Section */}
      <section className="bg-primary-50 dark:bg-gray-800/50 py-16 rounded-xl">
        <div className="container mx-auto px-4 text-center">
          <HeadphonesIcon className="mx-auto h-12 w-12 text-primary-600 dark:text-primary-400" />
          <h2 className="text-3xl font-bold mt-4 text-gray-900 dark:text-white">Read & Listen, All for One Price</h2>
          <p className="mt-2 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Your story doesn't have to stop. With every eligible eBook purchase, you get the full audiobook version completely <span className="font-bold text-primary-600 dark:text-primary-400">FREE</span>. Switch seamlessly between reading and listening on the go.
          </p>
        </div>
      </section>
      
      {/* Top Selling Books */}
      <BookCarousel title="Top Selling Books" books={topSellingBooks} viewAllPage={Page.SHOP} />

      {/* Recently Added */}
      <BookCarousel title="Recently Added" books={recentlyAddedBooks} viewAllPage={Page.SHOP} />

      {/* Testimonials */}
       <section className="bg-gray-100 dark:bg-gray-800/50 py-16 rounded-xl">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">What Our Readers Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} testimonial={testimonial} />
            ))}
            </div>
        </div>
       </section>

      {/* Blog Teaser */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8">From Our Blog</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {recentBlogPosts.map(post => <BlogPostCard key={post.id} post={post} />)}
        </div>
        <div className="text-center mt-8">
          <button onClick={() => navigateTo(Page.BLOG)} className="px-6 py-2 font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-500 transition">
            Read More Articles &rarr;
          </button>
        </div>
      </section>

      {/* Free eBook Offer */}
      <section className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-700 dark:to-primary-900">
          <div className="absolute inset-0 bg-grid-slate-100/[0.05] bg-[bottom_1px_center] mask-image-radial-fade"></div>
          <div className="relative mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-24 lg:items-center">
              <div className="lg:pr-12">
                  <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                      <span className="block">Get Your FREE eBook Today!</span>
                  </h2>
                  <p className="mt-4 text-lg leading-6 text-primary-200">
                      Join our community of readers and receive a complimentary copy of 'The AI Revolution' instantly. Dive into the future of technology, on us.
                  </p>
                  <form className="mt-8 sm:flex">
                      <label htmlFor="email-address-offer" className="sr-only">Email address</label>
                      <input
                          id="email-address-offer"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          className="w-full rounded-md border-white px-5 py-3 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-700"
                          placeholder="Enter your email"
                      />
                      <button
                          type="submit"
                          className="mt-3 flex w-full items-center justify-center rounded-md border border-transparent bg-white px-5 py-3 text-base font-medium text-primary-600 shadow-md hover:bg-primary-50 sm:mt-0 sm:ml-3 sm:w-auto sm:flex-shrink-0"
                      >
                          Claim My Free eBook
                      </button>
                  </form>
              </div>
              <div className="mt-12 lg:mt-0 flex justify-center">
                  <div className="aspect-w-3 aspect-h-4 transform rotate-3 hover:rotate-0 hover:scale-105 transition-transform duration-300 shadow-2xl rounded-lg overflow-hidden w-64">
                      <img className="object-cover" src="https://picsum.photos/seed/ai-revolution/800/1200" alt="Free eBook: The AI Revolution" />
                  </div>
              </div>
          </div>
      </section>

    </div>
  );
};

export default HomePage;
