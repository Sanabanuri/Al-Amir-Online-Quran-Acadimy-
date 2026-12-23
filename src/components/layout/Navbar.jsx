import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';

const NAV_ITEMS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });
  const menuButtonRef = useRef(null);

  // Sync dark/light theme attribute on <html> and persist choice
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Monitor scroll for subtle shadow & compact navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Handle Escape key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Instant section navigation with sticky navbar offset
  const handleNavClick = (e, href) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    setMobileMenuOpen(false);

    if (href === '#top') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', href);
      }
      return;
    }

    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'instant', block: 'start' });
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', href);
      }
    }
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
        <Container size="xl">
          <nav className="navbar__inner" aria-label="Main Navigation">
            {/* Logo */}
            <a
              href="#top"
              className="navbar__logo"
              onClick={(e) => handleNavClick(e, '#top')}
              aria-label="Al-Amir Online Quran Academy - Home"
            >
              <img
                src="/academy-logo.png"
                alt="Al-Amir Online Quran Academy Logo"
                className="navbar__logo-img"
              />
              <div className="navbar__logo-text">
                <span className="navbar__logo-title">Al-Amir</span>
                <span className="navbar__logo-subtitle">Online Quran Academy</span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <ul className="navbar__links" role="list">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="navbar__item">
                  <a
                    href={item.href}
                    className="navbar__link"
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Theme Toggle & Actions */}
            <div className="navbar__right-controls">
              <button
                type="button"
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {/* Desktop Call to Action */}
              <div className="navbar__actions">
                <Button
                  variant="secondary"
                  size="md"
                  href="#trial"
                  onClick={(e) => handleNavClick(e, '#trial')}
                >
                  Book Free Trial
                </Button>
              </div>

              {/* Mobile Hamburger Toggle */}
              <button
                ref={menuButtonRef}
                type="button"
                className="navbar__toggle"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-menu"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
              >
                {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </nav>
        </Container>
      </header>

      {/* Mobile Drawer Menu (rendered outside <header> so backdrop-filter on .navbar does not trap position: fixed) */}
      <div
        id="mobile-nav-menu"
        className={`mobile-menu ${mobileMenuOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className="mobile-menu__backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
        <aside className="mobile-menu__drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation Menu">
          <div className="mobile-menu__header">
            <div className="navbar__logo">
              <img
                src="/academy-logo.png"
                alt="Al-Amir Online Quran Academy Logo"
                className="navbar__logo-img"
              />
              <div className="navbar__logo-text">
                <span className="navbar__logo-title">Al-Amir</span>
                <span className="navbar__logo-subtitle">Online Quran Academy</span>
              </div>
            </div>
            <button
              type="button"
              className="mobile-menu__close"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={22} />
            </button>
          </div>

          <ul className="mobile-menu__links" role="list">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="mobile-menu__item">
                <a
                  href={item.href}
                  className="mobile-menu__link"
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  <span>{item.label}</span>
                  <ArrowRight size={15} className="mobile-menu__link-icon" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-menu__footer">
            <Button
              variant="secondary"
              size="lg"
              href="#trial"
              className="mobile-menu__cta"
              onClick={(e) => handleNavClick(e, '#trial')}
            >
              Book Free Trial
            </Button>
          </div>
        </aside>
      </div>
    </>
  );
}