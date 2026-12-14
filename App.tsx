import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Landing from './pages/Landing';
import HowItWorks from './pages/HowItWorks';
import Reviews from './pages/Reviews';
import { LANDING_PAGES } from './lib/landing';
import WhatsAppButton from './components/WhatsAppButton';
import { RoutePath } from './types';
import { usePageMeta } from './lib/seo';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  usePageMeta(pathname);
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const App: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path={RoutePath.Home} element={<Home />} />
            <Route path={RoutePath.About} element={<About />} />
            <Route path={RoutePath.Services} element={<Services />} />
            <Route path={RoutePath.Contact} element={<Contact />} />
            <Route path={RoutePath.HowItWorks} element={<HowItWorks />} />
            <Route path={RoutePath.Reviews} element={<Reviews />} />
            {LANDING_PAGES.map((p) => (
              <React.Fragment key={p.path}>
                <Route path={p.path} element={<Landing path={p.path} />} />
              </React.Fragment>
            ))}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default App;