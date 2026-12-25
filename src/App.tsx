import { lazy, Suspense, useEffect, useRef, type MouseEvent } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/index';

const About = lazy(() => import('./pages/about'));
const ServicesPage = lazy(() => import('./pages/services'));
const PortfolioPage = lazy(() => import('./pages/portfolio'));
const Contact = lazy(() => import('./pages/contact'));

const pageTitles: Record<string, string> = {
  '/': 'Techflick Solutions | IT Services and Digital Marketing',
  '/about': 'About | Techflick Solutions',
  '/services': 'Services | Techflick Solutions',
  '/portfolio': 'Selected Work | Techflick Solutions',
  '/contact': 'Contact | Techflick Solutions',
};

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = pageTitles[pathname] ?? pageTitles['/'] ?? 'Techflick Solutions';
  }, [pathname]);

  useEffect(() => {
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = reduceMotion ? 'auto' : 'smooth';

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const timer = window.setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior, block: 'start' });
          if (!document.getElementById(`service-header-${id}`)) {
            const heading = element.querySelector<HTMLElement>('h1, h2, h3, h4');
            const target = heading ?? element;
            if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
          }
        } else {
          window.scrollTo(0, 0);
          document.getElementById('main-content')?.focus({ preventScroll: true });
        }
      }, 0);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function RouteFallback() {
  return (
    <Box
      role="status"
      aria-label="Loading page"
      sx={{
        display: 'grid',
        placeItems: 'center',
        minHeight: '45vh',
        py: 8,
      }}
    >
      <CircularProgress size={28} aria-hidden="true" />
    </Box>
  );
}

export default function App() {
  const { pathname, hash } = useLocation();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    if (hash) return;
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100dvh',
        bgcolor: 'background.default',
        color: 'text.primary',
      }}
    >
      <Box
        component="a"
        href="#main-content"
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          event.preventDefault();
          const main = document.getElementById('main-content');
          if (main) {
            main.focus({ preventScroll: true });
            main.scrollIntoView({ block: 'start' });
          }
        }}
        sx={(theme) => ({
          position: 'fixed',
          top: 16,
          left: 16,
          zIndex: theme.zIndex.tooltip + 1,
          px: 2,
          py: 1.25,
          borderRadius: 2,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          fontWeight: 600,
          textDecoration: 'none',
          transform: 'translateY(-200%)',
          transition: theme.transitions.create('transform'),
          '&:focus': {
            transform: 'translateY(0)',
            outline: `3px solid ${theme.palette.primary.main}`,
            outlineOffset: 2,
          },
        })}
      >
        Skip to main content
      </Box>

      <Header />

      <Box component="main" id="main-content" tabIndex={-1} sx={{ flex: 1, outline: 'none' }}>
        <Suspense fallback={<RouteFallback />}>
          <RouteEffects />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Box>

      <Footer />
    </Box>
  );
}
