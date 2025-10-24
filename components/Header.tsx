
import React, { useContext, useState } from 'react';
import { AppContext, Page } from '../context/AppContext';
import { SunIcon, MoonIcon, ShoppingCartIcon, UserIcon, MenuIcon, XIcon, RobotIcon } from './icons';
import { books } from '../data/mockData';

const Header: React.FC = () => {
  const { theme, toggleTheme, navigateTo, cart } = useContext(AppContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof books>([]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.length > 1) {
      const results = books.filter(book =>
        book.title.toLowerCase().includes(query.toLowerCase()) ||
        book.author.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(results.slice(0, 5));
    } else {
      setSearchResults([]);
    }
  };
  
  const handleResultClick = (bookId: number) => {
    navigateTo(Page.BOOK_DETAIL, bookId);
    setSearchQuery('');
    setSearchResults([]);
  };

  const navLinks = [
    { name: 'Home', page: Page.HOME },
    { name: 'Shop', page: Page.SHOP },
    { name: 'Blog', page: Page.BLOG },
    { name: 'About', page: Page.ABOUT },
    { name: 'Contact', page: Page.CONTACT },
  ];

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const NavContent = () => (
    <>
      {navLinks.map(link => (
        <button key={link.name} onClick={() => { navigateTo(link.page); setIsMenuOpen(false); }} className="text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200 px-3 py-2 rounded-md text-sm font-medium">
          {link.name}
        </button>
      ))}
    </>
  );

  return (
    <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-40 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button onClick={() => navigateTo(Page.HOME)} className="flex-shrink-0 flex items-center gap-2">
               <RobotIcon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
               <span className="text-xl font-bold text-gray-800 dark:text-white">EbookStore AI</span>
            </button>
            <nav className="hidden md:ml-10 md:flex md:space-x-8">
              <NavContent />
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative hidden sm:block">
              <input 
                type="text" 
                placeholder="Search books..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full py-2 pl-4 pr-10 w-48 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              />
              {searchResults.length > 0 && (
                <div className="absolute mt-1 w-full max-w-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg z-50">
                  <ul>
                    {searchResults.map(book => (
                      <li key={book.id}>
                        <button onClick={() => handleResultClick(book.id)} className="w-full text-left flex items-center p-3 hover:bg-gray-100 dark:hover:bg-gray-700">
                          <img src={book.coverImage} alt={book.title} className="w-10 h-14 object-cover mr-3"/>
                          <div>
                            <p className="font-semibold text-sm">{book.title}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{book.author}</p>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              {theme === 'light' ? <MoonIcon className="h-5 w-5 text-gray-600" /> : <SunIcon className="h-5 w-5 text-yellow-400" />}
            </button>

            <button onClick={() => navigateTo(Page.CART)} className="relative p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <ShoppingCartIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                  {totalCartItems}
                </span>
              )}
            </button>
            
            <button onClick={() => navigateTo(Page.ACCOUNT)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <UserIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
            </button>
            
            <div className="md:hidden">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md">
                    {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                </button>
            </div>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            <NavContent />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
