
import React, { useState, useMemo } from 'react';
import BookCard from '../components/BookCard';
import { books } from '../data/mockData';
import { Book } from '../types';

type SortOption = 'popularity' | 'rating' | 'price_asc' | 'price_desc' | 'newest';

const ShopPage: React.FC = () => {
  const [filters, setFilters] = useState<{ category: string; author: string }>({
    category: 'all',
    author: 'all',
  });
  const [sort, setSort] = useState<SortOption>('popularity');
  
  const allCategories = useMemo(() => ['all', ...Array.from(new Set(books.map(b => b.category)))], []);
  const allAuthors = useMemo(() => ['all', ...Array.from(new Set(books.map(b => b.author)))], []);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSort(e.target.value as SortOption);
  };

  const filteredAndSortedBooks = useMemo(() => {
    let filtered = [...books];

    if (filters.category !== 'all') {
      filtered = filtered.filter(book => book.category === filters.category);
    }
    if (filters.author !== 'all') {
        filtered = filtered.filter(book => book.author === filters.author);
    }

    switch (sort) {
      case 'popularity':
        // FIX: Changed `b.reviews - a.reviews` to `b.reviewCount - a.reviewCount` to match the Book type.
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'price_asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime());
        break;
    }
    
    return filtered;
  }, [books, filters, sort]);

  const SelectInput: React.FC<{name: string, value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, options: string[], label: string}> = ({name, value, onChange, options, label}) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
        <select
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md bg-white dark:bg-gray-700"
        >
            {options.map(opt => <option key={opt} value={opt}>{opt === 'all' ? `All ${label}` : opt}</option>)}
        </select>
    </div>
  );

  return (
    <div>
      <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">Our eBook Collection</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Browse our curated selection of digital books. Use the filters to find your next favorite read.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start mb-8 p-4 bg-white dark:bg-gray-800/50 rounded-lg border dark:border-gray-700">
         <SelectInput name="category" label="Category" value={filters.category} onChange={handleFilterChange} options={allCategories} />
         <SelectInput name="author" label="Author" value={filters.author} onChange={handleFilterChange} options={allAuthors} />
        <div className="md:col-span-2">
            <label htmlFor="sort" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Sort by</label>
            <select
                id="sort"
                name="sort"
                value={sort}
                onChange={handleSortChange}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md bg-white dark:bg-gray-700"
            >
                <option value="popularity">Popularity</option>
                <option value="rating">Highest Rating</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="newest">Newest</option>
            </select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
        {filteredAndSortedBooks.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

       {filteredAndSortedBooks.length === 0 && (
          <div className="text-center col-span-full py-16">
            <h3 className="text-xl font-semibold">No books found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your filters to find what you're looking for.</p>
          </div>
        )}
    </div>
  );
};

export default ShopPage;