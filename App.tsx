
import React, { useContext } from 'react';
import { AppContext, Page } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import BookDetailPage from './pages/BookDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import BlogListPage from './pages/BlogListPage';
import BlogPostPage from './pages/BlogPostPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AccountPage from './pages/AccountPage';
import AIChatbot from './components/AIChatbot';

const App: React.FC = () => {
  const { currentPage, currentPageData, theme } = useContext(AppContext);

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return <HomePage />;
      case Page.SHOP:
        return <ShopPage />;
      case Page.BOOK_DETAIL:
        return <BookDetailPage bookId={currentPageData as number} />;
      case Page.CART:
        return <CartPage />;
      case Page.CHECKOUT:
        return <CheckoutPage />;
      case Page.BLOG:
        return <BlogListPage />;
      case Page.BLOG_POST:
        return <BlogPostPage postId={currentPageData as number} />;
      case Page.ABOUT:
        return <AboutPage />;
      case Page.CONTACT:
        return <ContactPage />;
      case Page.ACCOUNT:
        return <AccountPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className={`${theme} font-sans`}>
      <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
        <Header />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderPage()}
        </main>
        <Footer />
        <AIChatbot />
      </div>
    </div>
  );
};

export default App;
