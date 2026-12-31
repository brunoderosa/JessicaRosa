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
import Privacy from './pages/Privacy';
import Refund from './pages/Refund';
import Blog from './pages/Blog';
import BlogPostPage from './pages/BlogPost';
import { BLOG_POSTS, blogPostPath } from './lib/blog';
import CookieBanner from './components/CookieBanner';
import { trackWhatsappClicks } from './lib/analytics';
import { LANDING_PAGES } from './lib/landing';
import WhatsAppButton from './components/WhatsAppButton';
import { RoutePath } from './types';
import { usePageMeta } from './lib/seo';

// Faz os blocos com a classe "r" aparecerem suavemente ao rolar a página
const useReveal = (pathname: string) => {
  useEffect(() => {
    (window as any).__reveal = true;
    const els = document.querySelectorAll('.r:not(.v)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('v'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('v');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  usePageMeta(pathname);
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const ir = () => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    ir();
    // A página ainda muda de altura enquanto carrega: mantém o lugar até a pessoa mexer (no máximo 3 s)
    const olho = new ResizeObserver(ir);
    olho.observe(document.body);
    const gestos = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    const parar = () => {
      olho.disconnect();
      clearTimeout(fim);
      gestos.forEach((g) => window.removeEventListener(g, parar));
    };
    const fim = setTimeout(parar, 3000);
    gestos.forEach((g) => window.addEventListener(g, parar, { passive: true }));
    return parar;
  }, [pathname, hash]);
  useReveal(pathname);
  useEffect(() => trackWhatsappClicks(), []);
  return null;
};

const App: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path={RoutePath.Home} element={<Home />} />
          <Route path={RoutePath.About} element={<About />} />
          <Route path={RoutePath.Services} element={<Services />} />
          <Route path={RoutePath.Contact} element={<Contact />} />
          <Route path={RoutePath.HowItWorks} element={<HowItWorks />} />
          <Route path={RoutePath.Reviews} element={<Reviews />} />
          <Route path={RoutePath.Privacy} element={<Privacy />} />
          <Route path={RoutePath.Refund} element={<Refund />} />
          <Route path={RoutePath.Blog} element={<Blog />} />
          {BLOG_POSTS.map((p) => (
            <React.Fragment key={p.slug}>
              <Route path={blogPostPath(p.slug)} element={<BlogPostPage slug={p.slug} />} />
            </React.Fragment>
          ))}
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
      <CookieBanner />
    </>
  );
};

export default App;
