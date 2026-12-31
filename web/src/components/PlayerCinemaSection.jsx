import { useState } from 'react';

const TICKER_ITEMS = [
  'ANDROID MOBILE v1.4.2',
  'IOS SIDELOAD .IPA v1.4.2',
  'ANDROID TV v1.4.0',
  'WINDOWS 10/11 x64 v1.3.2',
  'LINUX APPIMAGE v1.3.2',
  'DAILY LUCKY WHEEL · PERKS & SHOP',
  '47 BADGES · WHATSAPP FRIENDS CHAT',
  'TV COMPANION & NIGHT QUEUE',
  'CUSTOM DNS (ALL DEVICES)',
  'DISCORD RPC (MOBILE ONLY)',
  'ANILIST · MAL · KITSU · ANIDB',
  'ZERO MANDATORY ACCOUNTS',
];

const WATCH_PLATFORMS = {
  mobile: {
    id: 'mobile',
    tabLabel: 'Mobile Watch',
    icon: 'ri-smartphone-line',
    src: '/images/watch-mobile.jpeg',
    alt: 'AniWings Mobile landscape video player showing Demon Slayer Mugen Train Arc with screen lock, skip controls, subtitles, and PiP',
    topbarLeft: 'WATCH ON MOBILE // LANDSCAPE PLAYER',
    topbarRight: '15:00 / 26:29 · TOUCH LOCK · PIP',
    aspectClass: 'is-mobile-watch',
    summaryTitle: 'Touch-First Mobile Player (Android & iOS)',
    summaryCopy:
      'Built for portrait-to-landscape playback with a dedicated screen lock toggle, ±10s gesture seeking, smarter OP/ED/Recap auto-skip, multi-audio switching, and Android Picture-in-Picture.',
    hotspots: [
      {
        id: 'mob-lock',
        title: 'One-Tap Screen Lock',
        detail:
          'Lock touch inputs instantly during fullscreen playback so accidental taps never pause or scrub your episode.',
        x: '9%',
        y: '88%',
      },
      {
        id: 'mob-seek',
        title: '10s Scrubbing & Auto-Skip',
        detail:
          'Jump ±10 seconds, switch episodes, or let smart chapter markers skip openings and endings with an instant Undo button.',
        x: '56.8%',
        y: '74.5%',
      },
      {
        id: 'mob-subs',
        title: 'Subtitles & Dual Audio',
        detail:
          'Toggle Japanese SUB, English DUB, and translated dual-subtitle tracks cached locally for zero repeat data usage.',
        x: '83.5%',
        y: '9.5%',
      },
      {
        id: 'mob-pip',
        title: 'Android PiP & Playback Speed',
        detail:
          'Float video in Android Picture-in-Picture while chatting in Lounge, or fine-tune playback speed from the top bar.',
        x: '89.5%',
        y: '9.5%',
      },
    ],
  },
  desktop: {
    id: 'desktop',
    tabLabel: 'Desktop Watch',
    icon: 'ri-computer-line',
    src: '/images/watch-desktop.png',
    alt: 'AniWings Desktop video player on Windows and Linux showing Demon Slayer Mugen Train with volume slider, episode switcher, and settings',
    topbarLeft: 'WATCH ON DESKTOP // WINDOWS & LINUX (1920×1080)',
    topbarRight: '1:44:18 / 1:56:48 · HARDWARE ACCEL · CUSTOM DNS',
    aspectClass: 'is-desktop-watch',
    summaryTitle: 'Native Desktop Player (Windows & Linux)',
    summaryCopy:
      'High-framerate 64-bit playback on Windows 10/11 and Linux AppImage with precision volume slider, inline episode drawer, built-in Custom DNS, and two-way OAuth MAL/AniList sync.',
    hotspots: [
      {
        id: 'desk-vol',
        title: 'Precision Volume & Transport',
        detail:
          'Smooth mouse-driven volume slider paired with ±10s skip controls and keyboard-friendly transport buttons.',
        x: '14%',
        y: '94.5%',
      },
      {
        id: 'desk-scrobble',
        title: '85% Auto-Scrobble Progress',
        detail:
          'Crossing 85% on the timeline automatically logs episode completion to your linked MyAnimeList or AniList account.',
        x: '84.5%',
        y: '89%',
      },
      {
        id: 'desk-tools',
        title: 'Episode Drawer, Speed & Subtitles',
        detail:
          'Open episode lists, switch mirrors, adjust playback speed, or customize subtitle styling directly from the bottom dock.',
        x: '90.5%',
        y: '94.5%',
      },
      {
        id: 'desk-win',
        title: 'Windowed & Fullscreen Modes',
        detail:
          'Seamless fullscreen toggling and hardware-accelerated video decoding across Windows and Linux distributions.',
        x: '96.8%',
        y: '5%',
      },
    ],
  },
  tv: {
    id: 'tv',
    tabLabel: 'TV Watch',
    icon: 'ri-tv-2-line',
    src: '/images/watch-tv.png',
    alt: 'AniWings Android TV video player showing Demon Slayer Mugen Train with remote-friendly D-pad controls and big-screen seekbar',
    topbarLeft: 'WATCH ON TV // ANDROID TV · GOOGLE TV · FIRE TV',
    topbarRight: '1:44:18 / 1:56:48 · NIGHT QUEUE · CUSTOM DNS',
    aspectClass: 'is-tv-watch',
    summaryTitle: 'Modern Dark Cinema TV Player (Android TV & Fire TV)',
    summaryCopy:
      'Redesigned dark cinema UI built for TV remotes with full Continue on TV & Mobile Remote Control, Night Queue auto-play, automatic cross-device profile sync, restored QR login, and built-in Custom DNS.',
    hotspots: [
      {
        id: 'tv-dpad',
        title: 'Remote-First D-Pad Transport',
        detail:
          'Clean center controls for Previous, -10s, Play/Pause, +10s, and Next tuned for effortless TV remote navigation.',
        x: '50%',
        y: '92%',
      },
      {
        id: 'tv-hdr',
        title: 'HDR & Display Color Calibration',
        detail:
          'High-dynamic-range output with tuned contrast and clear 10-foot timeline readability across large living-room panels.',
        x: '81.5%',
        y: '83.5%',
      },
      {
        id: 'tv-top',
        title: 'TV Quick Controls & QR Sync',
        detail:
          'Access episodes, audio tracks, subtitles, and playback speed right from the top bar—synced via Mobile ↔ TV QR Login.',
        x: '84.5%',
        y: '6%',
      },
    ],
  },
};

export default function PlayerCinemaSection({
  version = '1.4.2',
  tvVersion = '1.4.0',
  desktopVersion = '1.3.2',
}) {
  const [platform, setPlatform] = useState('mobile');
  const [activeSpotId, setActiveSpotId] = useState(WATCH_PLATFORMS.mobile.hotspots[0].id);

  const currentStage = WATCH_PLATFORMS[platform];
  const selectedSpot =
    currentStage.hotspots.find((spot) => spot.id === activeSpotId) || currentStage.hotspots[0];

  const handlePlatformChange = (nextPlatform) => {
    setPlatform(nextPlatform);
    setActiveSpotId(WATCH_PLATFORMS[nextPlatform].hotspots[0].id);
  };

  return (
    <>
      <div className="spec-ticker" aria-hidden="true">
        <div className="spec-ticker__track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span className="spec-ticker__item" key={`${item}-${idx}`}>
              <span className="spec-ticker__dot" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <section className="section-cinema" id="section-about">
        <div className="aw-container">
          <div className="cinema-header">
            <div className="cinema-header__left">
              <span className="section-kicker">01 // ARCHITECTURE &amp; PLAYBACK</span>
              <h2 className="section-heading">
                Watch on Mobile, Desktop &amp; TV.
              </h2>
              <p className="section-sub">
                Each platform ships with its own purpose-built player UI—inspect the real watch
                experience separately for Android/iOS, Windows/Linux, and Android TV.
              </p>
            </div>

            <div className="cinema-mode-switch" role="tablist" aria-label="Watch platform selector">
              <button
                type="button"
                role="tab"
                aria-selected={platform === 'mobile'}
                className={`cinema-mode-btn${platform === 'mobile' ? ' is-active' : ''}`}
                onClick={() => handlePlatformChange('mobile')}
              >
                <i className="ri-smartphone-line" aria-hidden="true"></i>
                <span>Mobile (v{version})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={platform === 'desktop'}
                className={`cinema-mode-btn${platform === 'desktop' ? ' is-active' : ''}`}
                onClick={() => handlePlatformChange('desktop')}
              >
                <i className="ri-computer-line" aria-hidden="true"></i>
                <span>Desktop (v{desktopVersion})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={platform === 'tv'}
                className={`cinema-mode-btn${platform === 'tv' ? ' is-active' : ''}`}
                onClick={() => handlePlatformChange('tv')}
              >
                <i className="ri-tv-2-line" aria-hidden="true"></i>
                <span>TV (v{tvVersion})</span>
              </button>
            </div>
          </div>

          <div className="cinema-stage">
            <div className="cinema-frame__topbar">
              <span>{currentStage.topbarLeft}</span>
              <span>{currentStage.topbarRight}</span>
            </div>

            {/* Active Platform Player Capture */}
            <div className={`cinema-player-stage ${currentStage.aspectClass}`}>
              <div className="cinema-player-screen">
                <img
                  src={currentStage.src}
                  alt={currentStage.alt}
                  className="cinema-player-img"
                />

                {currentStage.hotspots.map((spot) => (
                  <button
                    key={spot.id}
                    type="button"
                    className={`cinema-hotspot${selectedSpot.id === spot.id ? ' is-active' : ''}`}
                    style={{ left: spot.x, top: spot.y }}
                    onClick={() => setActiveSpotId(spot.id)}
                    onMouseEnter={() => setActiveSpotId(spot.id)}
                    aria-label={spot.title}
                  >
                    <span className="cinema-hotspot__ring" />
                    <span className="cinema-hotspot__core" />
                  </button>
                ))}
              </div>
            </div>

            {/* Side-by-side 3-Device Switcher Strip showing Mobile, Desktop, and TV separately */}
            <div className="cinema-device-strip" role="group" aria-label="Compare Mobile, Desktop, and TV player captures">
              {[
                { key: 'mobile', label: 'Mobile Player', tag: `v${version} · 1600×720`, src: '/images/watch-mobile.jpeg' },
                { key: 'desktop', label: 'Desktop Player', tag: `v${desktopVersion} · 1920×1080`, src: '/images/watch-desktop.png' },
                { key: 'tv', label: 'Android TV Player', tag: `v${tvVersion} · 10-Foot UI`, src: '/images/watch-tv.png' },
              ].map((card) => {
                const isSelected = platform === card.key;
                return (
                  <button
                    key={card.key}
                    type="button"
                    className={`cinema-thumb-card${isSelected ? ' is-active' : ''}`}
                    onClick={() => handlePlatformChange(card.key)}
                  >
                    <div className="cinema-thumb-card__media">
                      <img src={card.src} alt={`${card.label} screenshot`} />
                    </div>
                    <div className="cinema-thumb-card__info">
                      <strong>{card.label}</strong>
                      <span>{card.tag}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="cinema-inspector">
              <div className="cinema-hotspot-pills">
                {currentStage.hotspots.map((spot, idx) => (
                  <button
                    key={spot.id}
                    type="button"
                    className={`cinema-pill${selectedSpot.id === spot.id ? ' is-active' : ''}`}
                    onClick={() => setActiveSpotId(spot.id)}
                  >
                    <span className="cinema-pill__idx">0{idx + 1}</span>
                    <span>{spot.title}</span>
                  </button>
                ))}
              </div>

              <div className="cinema-detail-grid">
                <div className="cinema-detail-active">
                  <span className="cinema-detail-label">SELECTED CONTROL</span>
                  <h3>{selectedSpot.title}</h3>
                  <p>{selectedSpot.detail}</p>
                </div>

                <div className="cinema-manifesto">
                  <h3>{currentStage.summaryTitle}</h3>
                  <p>{currentStage.summaryCopy}</p>
                  <p>
                    Core anime streaming, manga, and light novels require{' '}
                    <strong>zero mandatory accounts</strong> and include{' '}
                    <strong>zero pop-up or video ads</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
