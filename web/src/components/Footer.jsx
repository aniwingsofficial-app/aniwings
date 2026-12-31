import { Link, useLocation, useNavigate } from 'react-router-dom';

const SOCIALS = [
  {
    name: 'Discord',
    handle: 'Live Server & Support',
    href: 'https://discord.gg/WJfTDJmEVN',
    icon: 'ri-discord-fill',
  },
  {
    name: 'Telegram',
    handle: '@aniwings_community',
    href: 'https://t.me/aniwings_community',
    icon: 'ri-telegram-fill',
  },
  {
    name: 'Reddit',
    handle: 'r/AniWings_Official',
    href: 'https://www.reddit.com/r/AniWings_Official/',
    icon: 'ri-reddit-fill',
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (e, id) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="site-footer">
      <div className="aw-container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand" aria-label="AniWings">
              <img src="/images/logo.png" alt="AniWings logo" />
              <span>
                Ani<span className="accent">Wings</span>
              </span>
            </Link>
            <p className="footer-manifesto">
              Independent anime streaming, manga &amp; light novel reader, and real-time Watch Rooms
              built for Android, iOS, Android TV, Windows, and Linux. Zero mandatory accounts, zero
              intrusive pop-ups.
            </p>
            <div className="footer-socials">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-pill"
                  title={social.name}
                >
                  <i className={social.icon} aria-hidden="true"></i>
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Navigation</h3>
            <ul className="footer-list">
              <li>
                <a href="/#heading-content" onClick={(e) => handleSectionLink(e, 'heading-content')}>
                  Overview
                </a>
              </li>
              <li>
                <a href="/#section-about" onClick={(e) => handleSectionLink(e, 'section-about')}>
                  Player &amp; TV Tour
                </a>
              </li>
              <li>
                <a href="/#section-features" onClick={(e) => handleSectionLink(e, 'section-features')}>
                  Features &amp; Capabilities
                </a>
              </li>
              <li>
                <a href="/#section-download" onClick={(e) => handleSectionLink(e, 'section-download')}>
                  Release Downloads
                </a>
              </li>
              <li>
                <a href="https://ani-wings.web.app/" target="_blank" rel="noopener noreferrer">
                  AniWings Web App
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Platforms &amp; Support</h3>
            <ul className="footer-list">
              <li>
                <a href="/#dl-android" onClick={(e) => handleSectionLink(e, 'section-download')}>
                  Android &amp; iOS Releases
                </a>
              </li>
              <li>
                <a href="/#dl-tv" onClick={(e) => handleSectionLink(e, 'section-download')}>
                  Android TV &amp; Desktop
                </a>
              </li>
              <li>
                <a href="/#apk-verification" onClick={(e) => handleSectionLink(e, 'apk-verification')}>
                  SHA-256 &amp; VirusTotal
                </a>
              </li>
              <li>
                <a href="mailto:aniwingsofficialdeveloper@gmail.com">Developer Support</a>
              </li>
              <li>
                <a
                  href="https://github.com/aniwingsofficial-app/aniwings/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub Release Archive
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-disclaimer">
            AniWings acts strictly as a client interface and does not host, upload, or own
            third-party anime, manga, or novel media.
          </p>
          <div className="footer-meta-row">
            <span>&copy; {currentYear} AniWings. Built independently for anime fans.</span>
            <span className="footer-build-stamp">ANDROID · IOS · TV · WIN · LINUX</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
