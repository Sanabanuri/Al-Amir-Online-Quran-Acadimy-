import React from 'react';
import { BookOpen, Mail, Phone, Clock, ArrowUp, Facebook } from 'lucide-react';
import Container from './common/Container';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, href) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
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

  const navLinks = [
    { label: 'Home', href: '#top' },
    { label: 'About Us', href: '#about' },
    { label: 'Quran Courses', href: '#courses' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Tuition & Plans', href: '#pricing' },
    { label: 'Frequently Asked Questions', href: '#faq' },
    { label: 'Contact Admissions', href: '#contact' },
  ];

  const courseLinks = [
    { label: 'Noorani Qaida for Beginners', href: '#courses' },
    { label: 'Quran Reading with Tajweed', href: '#courses' },
    { label: 'Hifz-ul-Quran Memorization', href: '#courses' },
    { label: 'Quran Translation & Tafseer', href: '#courses' },
    { label: 'Islamic Studies & Daily Duas', href: '#courses' },
  ];

  return (
    <footer className="footer" role="contentinfo" aria-label="Academy Footer">
      <div className="footer__main">
        <Container size="xl">
          <div className="footer__grid">
            {/* Column 1: Brand & Mission */}
            <div className="footer__col footer__col--brand">
              <a
                href="#top"
                className="footer__logo"
                onClick={(e) => handleNavClick(e, '#top')}
                aria-label="Al-Amir Online Quran Academy - Return to Top"
              >
                <img
                  src="/academy-logo.jpg"
                  alt="Al-Amir Online Quran Academy Logo"
                  className="footer__logo-img"
                />
                <div className="footer__logo-text">
                  <span className="footer__logo-title">Al-Amir</span>
                  <span className="footer__logo-subtitle">Online Quran Academy</span>
                </div>
              </a>

              <p className="footer__about-text">
                Dedicated to providing authentic, personalized online Quran education. We empower students of all ages worldwide to recite, understand, and memorize the Holy Quran with proper Tajweed and spiritual connection.
              </p>

              <div className="footer__academic-focus">
                <span>1-on-1 Personalized Classes</span>
                <span>•</span>
                <span>Male & Female Scholars</span>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="footer__col">
              <h4 className="footer__col-title">Navigation</h4>
              <ul className="footer__links-list">
                {navLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="footer__link"
                      onClick={(e) => handleNavClick(e, item.href)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Courses */}
            <div className="footer__col">
              <h4 className="footer__col-title">Our Courses</h4>
              <ul className="footer__links-list">
                {courseLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="footer__link"
                      onClick={(e) => handleNavClick(e, item.href)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact & Office (Placeholders) */}
            <div className="footer__col">
              <h4 className="footer__col-title">Admissions Office</h4>
              <ul className="footer__contact-list">
                <li className="footer__contact-item">
                  <Mail size={16} className="footer__contact-icon" aria-hidden="true" />
                  <div>
                    <span className="footer__contact-label">Email Admissions:</span>
                    <a href="mailto:alamironlin.666@gmail.com" className="footer__contact-val">
                      alamironlin.666@gmail.com
                    </a>
                  </div>
                </li>
                <li className="footer__contact-item">
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="footer__contact-icon footer__contact-icon--wa"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM9.13 7.53C8.94 7.53 8.63 7.6 8.37 7.88C8.11 8.16 7.38 8.85 7.38 10.24C7.38 11.63 8.39 12.97 8.53 13.16C8.67 13.35 10.53 16.21 13.38 17.44C14.06 17.73 14.59 17.91 15 18.04C15.68 18.26 16.3 18.23 16.79 18.15C17.34 18.07 18.48 17.46 18.71 16.8C18.95 16.14 18.95 15.58 18.88 15.46C18.81 15.34 18.62 15.27 18.34 15.13C18.06 14.99 16.68 14.31 16.42 14.22C16.16 14.13 15.97 14.08 15.79 14.36C15.6 14.64 15.06 15.27 14.9 15.46C14.74 15.65 14.57 15.67 14.29 15.53C14.01 15.39 13.11 15.1 12.05 14.15C11.22 13.41 10.66 12.5 10.5 12.22C10.34 11.94 10.48 11.79 10.62 11.65C10.75 11.52 10.9 11.32 11.04 11.16C11.18 11 11.23 10.88 11.32 10.7C11.41 10.51 11.37 10.35 11.3 10.21C11.23 10.07 10.66 8.69 10.43 8.13C10.2 7.58 9.97 7.66 9.8 7.65C9.64 7.64 9.45 7.53 9.13 7.53Z" />
                  </svg>
                  <div>
                    <span className="footer__contact-label">WhatsApp</span>
                    <a
                      href="https://wa.me/923198066602"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer__contact-val"
                    >
                      +923198066602
                    </a>
                  </div>
                </li>
                <li className="footer__contact-item">
                  <Phone size={16} className="footer__contact-icon" aria-hidden="true" />
                  <div>
                    <span className="footer__contact-label">Phone</span>
                    <a href="tel:+923198066602" className="footer__contact-val">
                      +923198066602
                    </a>
                  </div>
                </li>
                <li className="footer__contact-item">
                  <Facebook size={16} className="footer__contact-icon footer__contact-icon--fb" aria-hidden="true" />
                  <div>
                    <span className="footer__contact-label">Official Facebook:</span>
                    <a
                      href="https://www.facebook.com/share/19V1mZBUes/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer__contact-val footer__contact-val--fb"
                      aria-label="Visit Al-Amir Online Quran Academy on Facebook (opens in new tab)"
                    >
                      Follow Our Facebook Page
                    </a>
                  </div>
                </li>
                <li className="footer__contact-item">
                  <Clock size={16} className="footer__contact-icon" aria-hidden="true" />
                  <div>
                    <span className="footer__contact-label">Operating Hours:</span>
                    <span className="footer__contact-val-text">24/7 Flexible International Schedules</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Bar with Dynamic Copyright */}
      <div className="footer__bottom">
        <Container size="xl">
          <div className="footer__bottom-inner">
            <p className="footer__copyright">
              &copy; {currentYear} Al-Amir Online Quran Academy. All rights reserved.
            </p>
            <div className="footer__bottom-meta">
              <span className="footer__disclaimer-tag">Static React Application • Frontend Demo</span>
              <button
                type="button"
                className="footer__back-to-top"
                onClick={(e) => handleNavClick(e, '#top')}
                aria-label="Back to top of page"
              >
                <span>Back to Top</span>
                <ArrowUp size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}