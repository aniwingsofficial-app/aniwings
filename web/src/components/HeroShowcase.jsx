import { useState, useEffect, useRef } from 'react';
import CountUp from './CountUp';

const APP_SCREENS = [
  {
    id: 'home',
    index: '01',
    label: 'Home',
    src: '/images/home.jpeg',
    alt: 'AniWings Mobile Home Screen with Naruto Shippuden hero, Hot Right Now, and Reading tab',
    title: 'Curated Home Feed',
    meta: 'Watch Now · Reading Tab · Hot Right Now',
  },
  {
    id: 'browse',
    index: '02',
    label: 'Browse',
    src: '/images/browse.jpeg',
    alt: 'AniWings Browse Anime grid with A-Z sorting and genre filters',
    title: 'Anime Catalog & Filters',
    meta: 'A–Z Sort · Action · Adventure · Comedy',
  },
  {
    id: 'manga',
    index: '03',
    label: 'Manga',
    src: '/images/manga.jpeg',
    alt: 'AniWings Manga Reader hub with latest chapters, manhwa, and provider tabs',
    title: 'Manga, Manhwa & Comics',
    meta: 'Latest Chapters · Multi-Provider Sources',
  },
  {
    id: 'novel',
    index: '04',
    label: 'Novels',
    src: '/images/novel.jpeg',
    alt: 'AniWings Light Novels library featuring 880+ official light novels',
    title: '880+ Light Novels Library',
    meta: 'Official Volumes · Reflow & Read-Aloud TTS',
  },
  {
    id: 'details',
    index: '05',
    label: 'Details',
    src: '/images/details.jpeg',
    alt: 'AniWings Details page with Play, Download, Read Manga, Light Novel, and Continue on TV',
    title: 'Unified Watch & Read Hub',
    meta: 'Play · Read Manga · Light Novel · TV Handoff',
  },
  {
    id: 'schedule',
    index: '06',
    label: 'Schedule',
    src: '/images/schedule.jpeg',
    alt: 'AniWings 7-day airing schedule timeline with aired badges',
    title: 'Live Simulcast Timeline',
    meta: 'Daily Release Status · Instant Play',
  },
  {
    id: 'signin',
    index: '07',
    label: 'Sign In',
    src: '/images/sign-in.jpeg',
    alt: 'AniWings optional Sign In screen with Google and Apple sync',
    title: 'Optional Account & Sync',
    meta: 'No Mandatory Login · Google & Apple Sync',
  },
];

export default function HeroShowcase({
  androidVersion,
  tvVersion,
  desktopVersion,
  totalDownloads,
  onSelectPlatformJump,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const heroRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % APP_SCREENS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const handleHeroPointerMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      el.style.setProperty('--hero-mx', `${x}px`);
      el.style.setProperty('--hero-my', `${y}px`);
      el.style.setProperty('--hero-active', '1');
    });
  };

  const handleHeroPointerLeave = () => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty('--hero-active', '0');
  };

  const handleStageMove = (e) => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 8).toFixed(2)),
      ry: Number((px * 10).toFixed(2)),
    });
  };

  const handleStageLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setPaused(false);
  };

  const scrollTo = (id) => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const activeScreen = APP_SCREENS[activeIdx];

  const platformSpecs = [
    { id: 'android', label: 'Android', ver: `v${androidVersion}`, icon: 'ri-android-fill' },
    { id: 'ios', label: 'iOS .ipa', ver: `v${androidVersion}`, icon: 'ri-apple-fill' },
    { id: 'tv', label: 'Android TV', ver: `v${tvVersion}`, icon: 'ri-tv-2-line' },
    { id: 'windows', label: 'Windows', ver: `v${desktopVersion}`, icon: 'ri-windows-fill' },
    { id: 'linux', label: 'Linux', ver: `v${desktopVersion}`, icon: 'ri-terminal-box-line' },
  ];

  return (
    <section
      id="heading-content"
      className="hero-section"
      ref={heroRef}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
    >
      <div className="hero-bg-layer" aria-hidden="true">
        <div className="hero-bg-posters" />
        <div className="hero-bg-grid" />
        <div className="hero-bg-spotlight" />
        <div className="hero-bg-vignette" />
      </div>

      <div className="hero-reg-strip" aria-hidden="true">
        <span>AW // CH.01 — RELEASE {androidVersion}</span>
        <span>ANIME · MANGA · 880+ LIGHT NOVELS · ZERO POP-UP ADS</span>
      </div>

      <div className="aw-container hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow__tag">
              <span className="status-pulse" aria-hidden="true" />
              v{androidVersion} LIVE
            </span>
            <span className="hero-eyebrow__stat">
              <CountUp value={totalDownloads} suffix="+" /> installs across 5 platforms
            </span>
          </div>

          <h1 className="hero-title">
            <span className="hero-title__accent">AniWings</span> &mdash; Watch anime, manga &amp; novels.
          </h1>

          <p className="hero-subtitle">
            AniWings v{androidVersion} &amp; TV v{tvVersion} bring the Daily Lucky Wheel, unified
            Perks &amp; Shop, a 47-badge Permanent Vault, TV Companion &amp; Night Queue, and Custom
            DNS across Android, iOS, Android TV, Windows, and Linux—with zero forced sign-ups.
          </p>

          <div className="hero-actions">
            <a
              href="#section-download"
              className="aw-btn aw-btn--primary aw-btn--lg"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('section-download');
              }}
            >
              <i className="ri-download-2-line" aria-hidden="true"></i>
              <span>Download v{androidVersion}</span>
              <i className="ri-arrow-right-line aw-btn__arrow" aria-hidden="true"></i>
            </a>

            <a
              href="https://ani-wings.web.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="aw-btn aw-btn--outline aw-btn--lg"
            >
              <i className="ri-global-line accent" aria-hidden="true"></i>
              <span>Visit AniWings Website</span>
              <i className="ri-external-link-line aw-btn__arrow" aria-hidden="true"></i>
            </a>

            <a
              href="#section-about"
              className="aw-btn aw-btn--ghost aw-btn--lg"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('section-about');
              }}
            >
              <i className="ri-play-circle-line" aria-hidden="true"></i>
              <span>Player &amp; TV Tour</span>
            </a>
          </div>

          <div className="hero-platforms" role="group" aria-label="Supported platforms">
            {platformSpecs.map((plat) => (
              <button
                key={plat.id}
                type="button"
                className="hero-platform-chip"
                onClick={() => {
                  if (onSelectPlatformJump) onSelectPlatformJump(plat.id);
                  scrollTo('section-download');
                }}
              >
                <i className={plat.icon} aria-hidden="true"></i>
                <span className="hero-platform-chip__name">{plat.label}</span>
                <span className="hero-platform-chip__ver">{plat.ver}</span>
              </button>
            ))}
          </div>
        </div>

        <div
          className="hero-stage-col"
          onPointerEnter={() => setPaused(true)}
          onPointerMove={handleStageMove}
          onPointerLeave={handleStageLeave}
        >
          <div className="hero-stage-frame">
            <div className="hero-stage-header">
              <span className="hero-stage-code">
                VIEWPORT // {activeScreen.index} OF 0{APP_SCREENS.length}
              </span>
              <span className="hero-stage-live">REAL APP CAPTURE</span>
            </div>

            <div className="hero-device-perspective">
              <div
                className="hero-device-bezel"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                <div className="hero-device-notch" aria-hidden="true" />
                <div className="hero-device-viewport">
                  {APP_SCREENS.map((screen, idx) => (
                    <img
                      key={screen.id}
                      src={screen.src}
                      alt={screen.alt}
                      className={`hero-device-img${idx === activeIdx ? ' is-visible' : ''}`}
                      loading="eager"
                    />
                  ))}
                </div>
              </div>

              <div className="hero-stage-caption">
                <div className="hero-stage-caption__top">
                  <strong>{activeScreen.title}</strong>
                  <span>{activeScreen.index}</span>
                </div>
                <p>{activeScreen.meta}</p>
              </div>
            </div>

            <div className="hero-screen-tabs" role="tablist" aria-label="App screen preview">
              {APP_SCREENS.map((screen, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`hero-screen-tab${selected ? ' is-active' : ''}`}
                    onClick={() => {
                      setActiveIdx(idx);
                      setPaused(true);
                    }}
                  >
                    <span className="hero-screen-tab__num">{screen.index}</span>
                    <span>{screen.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
