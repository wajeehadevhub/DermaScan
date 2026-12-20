import React, { useEffect, useRef, useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
} from 'react-router-dom';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import {
  FiActivity,
  FiHome,
  FiCamera,
  FiClock,
  FiHeart,
  FiSun,
  FiMoon,
  FiUsers,
} from 'react-icons/fi';

// Page imports
import Home from './pages/Home';
import Scan from './pages/Scan';
import History from './pages/History';
import FirstAid from './pages/FirstAid';
import Doctors from './pages/Doctors';
import Tips from './pages/Tips';

const navLinks = [
  { to: '/', label: 'Home', icon: <FiHome />, end: true },
  { to: '/scan', label: 'Scan', icon: <FiCamera /> },
  { to: '/history', label: 'History', icon: <FiClock /> },
  { to: '/first-aid', label: 'First Aid', icon: <FiHeart /> },
  { to: '/tips', label: 'Tips', icon: <FiSun /> },
  { to: '/doctors', label: 'Doctors', icon: <FiUsers /> },
];

// Soft glow that follows the mouse
function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (ref.current) {
        ref.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
      }
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div
      className="cursor-glow"
      ref={ref}
      style={{ transform: 'translate(-600px, -600px)' }}
    />
  );
}

// Fallback page shown when no route matches
function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-1 fw-bold gradient-text">404</h1>
      <p className="lead text-muted mb-4">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary btn-lg px-5">Back to Home</Link>
    </div>
  );
}

// Routes with a smooth fade + slide between pages
function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/scan" element={<Scan />} />
          <Route path="/history" element={<History />} />
          <Route path="/first-aid" element={<FirstAid />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (err) {
      return 'light';
    }
  });

  // Apply theme to the whole page and remember it
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-bs-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (err) {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <Router>
      {/* Animated background */}
      <div className="bg-blobs" aria-hidden="true">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
      </div>
      <CursorGlow />

      {/* Toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: '14px',
            background: 'var(--toast-bg)',
            color: 'var(--ink)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--glass-border)',
            boxShadow: 'var(--shadow-soft)',
          },
        }}
      />

      <div className="app-shell d-flex flex-column min-vh-100">
        {/* Glass navbar */}
        <Navbar expand="lg" collapseOnSelect sticky="top" className="app-navbar py-2">
          <Container>
            <Navbar.Brand as={Link} to="/" className="d-flex align-items-center fw-bold fs-4">
              <span className="brand-icon">
                <FiActivity size={20} />
              </span>
              <span className="gradient-text">DermaScan</span>
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="main-navbar-nav" />
            <Navbar.Collapse id="main-navbar-nav">
              <Nav className="ms-auto align-items-lg-center gap-lg-1">
                {navLinks.map((link) => (
                  <Nav.Link key={link.to} as={NavLink} to={link.to} end={link.end}>
                    {link.icon}
                    <span>{link.label}</span>
                  </Nav.Link>
                ))}
                <button
                  type="button"
                  className="theme-toggle ms-lg-2 my-2 my-lg-0"
                  onClick={toggleTheme}
                  aria-label="Toggle dark mode"
                >
                  {theme === 'dark' ? <FiSun /> : <FiMoon />}
                </button>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Main content area */}
        <Container as="main" className="py-4 py-md-5 flex-grow-1">
          <AnimatedRoutes />
        </Container>

        {/* Footer with medical disclaimer */}
        <footer className="app-footer text-center py-3 mt-auto">
          <Container>
            <small>
              ⚠️ This is a screening tool only and not a medical diagnosis.
              Please consult a qualified doctor to confirm.
            </small>
          </Container>
        </footer>
      </div>
    </Router>
  );
}

export default App;