import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Overview', href: '#heading-content', id: 'heading-content', icon: 'ri-home-4-line' },
  { label: 'Showcase', href: '#section-about', id: 'section-about', icon: 'ri-movie-2-line' },
  { label: 'Features', href: '#section-features', id: 'section-features', icon: 'ri-layout-grid-line' },
  { label: 'Downloads', href: '#section-download', id: 'section-download', icon: 'ri-download-2-line' },
];

export default function Navbar({ version = '1.4.2' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('heading-content');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['heading-content', 'section-about', 'section-features', 'section-download'];
    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      observer.observe(el);
      return observer;
    });

    return () => observers.forEach((obs) => obs && obs.disconnect());
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: item.id } });
      return;
    }

    const el = document.getElementById(item.id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCommunityClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    const footer = document.getElementById('footer');
    if (footer) footer.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-nav__bar">
        <Link to="/" className="site-nav__brand" aria-label="AniWings" onClick={() => setMenuOpen(false)}>
          <span className="site-nav__logo-frame">
            <img src="/images/logo.png" alt="AniWings" />
          </span>
          <span className="site-nav__wordmark">
            Ani<span>Wings</span>
          </span>
          <span className="site-nav__ver-tag">v{version}</span>
        </Link>

        <nav className="site-nav__links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`/${item.href}`}
                className={`site-nav__link${isActive ? ' is-active' : ''}`}
                onClick={(e) => handleNavClick(e, item)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="site-nav__actions">
          <a
            href="#footer"
            className="site-nav__cta"
            onClick={handleCommunityClick}
            id="navbar-follow-btn"
          >
            <i className="ri-discord-line" aria-hidden="true"></i>
            <span>Community</span>
          </a>

          <button
            type="button"
            className={`site-nav__toggle${menuOpen ? ' is-open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <div
        className={`mobile-drawer-backdrop${menuOpen ? ' is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="mobile-nav-drawer"
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div className="mobile-drawer__head">
          <div className="mobile-drawer__id">
            <img src="/images/logo.png" alt="AniWings" />
            <div>
              <strong>AniWings</strong>
              <span>Release v{version}</span>
            </div>
          </div>
          <button
            type="button"
            className="mobile-drawer__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <i className="ri-close-line"></i>
          </button>
        </div>

        <div className="mobile-drawer__list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`/${item.href}`}
                className={`mobile-drawer__link${isActive ? ' is-active' : ''}`}
                onClick={(e) => handleNavClick(e, item)}
              >
                <span className="mobile-drawer__icon">
                  <i className={item.icon}></i>
                </span>
                <span className="mobile-drawer__label">{item.label}</span>
                <i className="ri-arrow-right-s-line mobile-drawer__arrow"></i>
              </a>
            );
          })}
        </div>

        <div className="mobile-drawer__foot">
          <a
            href="#section-download"
            className="aw-btn aw-btn--primary mobile-drawer__dl"
            onClick={(e) => handleNavClick(e, { href: '#section-download', id: 'section-download' })}
          >
            <i className="ri-download-2-line"></i>
            <span>Get AniWings v{version}</span>
          </a>
          <a
            href="#footer"
            className="aw-btn aw-btn--ghost mobile-drawer__dl"
            onClick={handleCommunityClick}
          >
            <i className="ri-group-line"></i>
            <span>Join Community</span>
          </a>
        </div>
      </aside>
    </header>
  );
}
