
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Dao from './pages/Dao';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    return window.location.hash.slice(1) || window.location.pathname.replace(/^\/(en|ru)(?=\/)/, '').replace(/\/$/, '') || '/';
  });

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(window.location.hash.slice(1) || window.location.pathname.replace(/^\/(en|ru)(?=\/)/, '').replace(/\/$/, '') || '/');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderRoute = () => {
    if (currentRoute.startsWith('/products/')) {
      const slug = currentRoute.split('/')[2];
      return <ProductDetail slug={slug} />;
    }

    if (currentRoute.startsWith('/blog/')) {
      const slug = currentRoute.split('/')[2];
      if (slug) return <BlogPost slug={slug} />;
    }

    if (currentRoute === "/contact" || currentRoute.startsWith("/contact?")) {
      const params = new URLSearchParams(currentRoute.split("?")[1] || "");
      return <Contact key={currentRoute} initialProduct={params.get("product") || ""} initialOffer={params.get("offer") || ""} />;
    }
    switch(currentRoute) {
      case '/': return <Home />;
      case '/products': return <Products />;
      case '/blog': return <Blog />;
      case '/dao': return <Dao />;
      case '/about': return <About />;
      case '/privacy': return <Privacy />;
      default: return <Home />;
    }
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen flex flex-col selection:bg-cyan-500/30 bg-white dark:bg-[#050505] text-[#050505] dark:text-white transition-colors duration-300">
          <Navbar />
          <main className="flex-grow">
            {renderRoute()}
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
