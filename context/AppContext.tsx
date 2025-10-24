
import React, { createContext, useState, ReactNode, useEffect } from 'react';
import { CartItem, Book } from '../types';

export enum Page {
  HOME,
  SHOP,
  BOOK_DETAIL,
  CART,
  CHECKOUT,
  BLOG,
  BLOG_POST,
  ABOUT,
  CONTACT,
  ACCOUNT
}

type Theme = 'light' | 'dark';

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  currentPage: Page;
  currentPageData: unknown;
  navigateTo: (page: Page, data?: unknown) => void;
  cart: CartItem[];
  addToCart: (book: Book, quantity?: number) => void;
  removeFromCart: (bookId: number) => void;
  updateCartQuantity: (bookId: number, quantity: number) => void;
  cartTotal: number;
  wishlist: Book[];
  addToWishlist: (book: Book) => void;
  removeFromWishlist: (bookId: number) => void;
  isBookInWishlist: (bookId: number) => boolean;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('light');
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [currentPageData, setCurrentPageData] = useState<unknown>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Book[]>([]);

  useEffect(() => {
    if (localStorage.getItem('theme') === 'dark' || 
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      setTheme('dark');
    } else {
      document.documentElement.classList.remove('dark');
      setTheme('light');
    }
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return newTheme;
    });
  };

  const navigateTo = (page: Page, data: unknown = null) => {
    setCurrentPage(page);
    setCurrentPageData(data);
    window.scrollTo(0, 0);
  };

  const addToCart = (book: Book, quantity: number = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.book.id === book.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.book.id === book.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { book, quantity }];
    });
  };

  const removeFromCart = (bookId: number) => {
    setCart(prevCart => prevCart.filter(item => item.book.id !== bookId));
  };



  const updateCartQuantity = (bookId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(bookId);
    } else {
      setCart(prevCart =>
        prevCart.map(item => (item.book.id === bookId ? { ...item, quantity } : item))
      );
    }
  };

  const cartTotal = cart.reduce((total, item) => total + item.book.price * item.quantity, 0);

  const addToWishlist = (book: Book) => {
    setWishlist(prev => {
        if (!prev.find(item => item.id === book.id)) {
            return [...prev, book];
        }
        return prev;
    });
  };

  const removeFromWishlist = (bookId: number) => {
    setWishlist(prev => prev.filter(item => item.id !== bookId));
  };
  
  const isBookInWishlist = (bookId: number) => {
    return wishlist.some(book => book.id === bookId);
  }

  const value = {
    theme,
    toggleTheme,
    currentPage,
    currentPageData,
    navigateTo,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    cartTotal,
    wishlist,
    addToWishlist,
    removeFromWishlist,
    isBookInWishlist,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
