import React, { useEffect, useState } from 'react';
import { CartProvider } from './context/CartContext';
import { INITIAL_REVIEWS } from './data/bakeryData';
import { fetchPersistedReviews } from './lib/api';
import { MenuCategory, PageRoute, ReviewItem } from './types';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SearchModal } from './components/SearchModal';
import { AboutPage } from './pages/AboutPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { OrderOnlinePage } from './pages/OrderOnlinePage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ServicesPage } from './pages/ServicesPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';

function TostyShell() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [menuCategory, setMenuCategory] = useState<MenuCategory>('All Items');
  const [menuSearchSeed, setMenuSearchSeed] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  useEffect(() => {
    let cancelled = false;
    fetchPersistedReviews().then((saved) => {
      if (!cancelled && saved.length > 0) {
        setReviews([...saved, ...INITIAL_REVIEWS]);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const navigate = (page: PageRoute) => {
    if (page !== 'menu') {
      setMenuSearchSeed('');
    }
    setCurrentPage(page);
  };

  const handleSelectCategory = (category: MenuCategory) => {
    setMenuCategory(category);
    setMenuSearchSeed('');
    setCurrentPage('menu');
  };

  const handleViewMenuSearch = (query: string) => {
    setMenuCategory('All Items');
    setMenuSearchSeed(query);
    setCurrentPage('menu');
  };

  const handleAddReview = (newReview: ReviewItem) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F1] text-[#29221E]">
      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            reviews={reviews}
            onNavigate={navigate}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {currentPage === 'menu' && (
          <MenuPage
            key={`menu-${menuSearchSeed}`}
            selectedCategory={menuCategory}
            onSelectCategory={setMenuCategory}
            initialSearch={menuSearchSeed}
            onOrderOnline={() => navigate('order-online')}
          />
        )}

        {currentPage === 'services' && <ServicesPage onNavigate={navigate} />}

        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}

        {currentPage === 'reviews' && (
          <ReviewsPage reviews={reviews} onAddReview={handleAddReview} />
        )}

        {currentPage === 'why-us' && <WhyChooseUsPage onNavigate={navigate} />}

        {currentPage === 'contact' && <ContactPage />}

        {currentPage === 'order-online' && (
          <OrderOnlinePage onProceedToCheckout={() => navigate('checkout')} />
        )}

        {currentPage === 'checkout' && (
          <CheckoutPage
            onBackToOrder={() => navigate('order-online')}
            onBackHome={() => navigate('home')}
          />
        )}

        {currentPage === 'design-system' && (
          <DesignSystemPage onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} onSelectCategory={handleSelectCategory} />

      <CartDrawer
        onCheckout={() => navigate('checkout')}
        onBrowseMenu={() => navigate('menu')}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onViewMenuSearch={handleViewMenuSearch}
      />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <TostyShell />
    </CartProvider>
  );
}
