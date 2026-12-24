import { useState } from 'react';

const ALL_CAPABILITIES = [
  {
    num: '01',
    pillar: 'privacy',
    icon: 'ri-shield-user-line',
    title: 'Privacy, PIN Lock & Private Mode',
    summary:
      'Watch immediately without mandatory accounts, protect your library with a 4-digit App PIN lock, and browse in Private Mode without saving watch history.',
    spec: '4-DIGIT PIN · NO HISTORY LOG',
  },
  {
    num: '02',
    pillar: 'playback',
    icon: 'ri-translate-2',
    title: 'Dual Audio & 27 App Languages',
    summary:
      'Switch instantly between Japanese SUB, English DUB, and multi-audio tracks during playback, alongside 27 localized app interface languages.',
    spec: 'SUB · DUB · 27 UI LOCALES',
  },
  {
    num: '03',
    pillar: 'playback',
    icon: 'ri-speed-up-line',
    title: 'Buffering-Free Engine',
    summary:
      'Stream in HD with fast CDN routing, multi-server automatic failover, and built-in DNS-over-HTTPS (DoH) options directly inside player settings.',
    spec: 'MULTI-CDN · BUILT-IN DOH',
  },
  {
    num: '04',
    pillar: 'playback',
    icon: 'ri-picture-in-picture-2-line',
    title: 'Smarter Auto-Skip & Android PiP',
    summary:
      'Skip OP/ED/Recap segments automatically with seekbar markers and an instant Undo control, plus full-frame Android Picture-in-Picture multitasking.',
    spec: 'OP/ED/RECAP · UNDO · PIP',
  },
  {
    num: '05',
    pillar: 'social',
    icon: 'ri-live-line',
    title: 'Watch Rooms & Lounge Chat',
    summary:
      'Host redesigned Watch Rooms with live party mini-chat & episode sync, and join AniWings Lounge with polls, spoilers, media share cards, swipe-to-reply, editing & role pings.',
    spec: 'SYNCED PARTY · LOUNGE',
  },
  {
    num: '06',
    pillar: 'social',
    icon: 'ri-chat-check-line',
    title: 'Friends, Badges & Wrapped',
    summary:
      'Chat with blue read ticks, online indicators, real-time mention & friend alerts, verified staff badges, the Permanent Badge Vault, and AniWings Wrapped recaps.',
    spec: 'READ TICKS · BADGE VAULT',
  },
  {
    num: '07',
    pillar: 'reader',
    icon: 'ri-book-open-line',
    title: 'Manga, Manhwa & 880+ Light Novels',
    summary:
      'Read thousands of manga via dedicated sources (Saitama, Sukuna, Jinwoo, Denji) and 880+ official light novels with CBZ/CBR/PDF offline downloads, AMOLED themes & Android Read-Aloud TTS.',
    spec: 'MANGA · 880+ NOVELS · TTS',
  },
  {
    num: '08',
    pillar: 'reader',
    icon: 'ri-folder-music-line',
    title: 'Custom Collections & 85% Scrobble',
    summary:
      'Organize anime into custom watchlist collections, enjoy automatic 85% episode scrobbling to MAL & AniList, and switch to dedicated Offline Library Mode.',
    spec: '85% SCROBBLE · COLLECTIONS',
  },
  {
    num: '09',
    pillar: 'reader',
    icon: 'ri-wifi-line',
    title: 'Auto Next-Episode Wi-Fi Downloads',
    summary:
      'Queue the next episode automatically over Wi-Fi while watching so your binge stays uninterrupted even on the go.',
    spec: 'WI-FI PREFETCH QUEUE',
  },
  {
    num: '10',
    pillar: 'reader',
    icon: 'ri-history-line',
    title: 'Fresh Simulcasts Everyday',
    summary:
      'Stay up to date with ongoing seasonal anime through live 7-day airing schedules and countdowns synced across MAL, AniList, Kitsu, and AniDB.',
    spec: '7-DAY SCHEDULE · 4 TRACKERS',
  },
  {
    num: '11',
    pillar: 'privacy',
    icon: 'ri-advertisement-line',
    title: 'Zero Intrusive Ads',
    summary:
      'No forced video mid-rolls, redirects, or pop-ups spoiling your watch sessions. Start streaming and reading immediately without subscription walls.',
    spec: 'ZERO MID-ROLLS · ZERO POPUPS',
  },
  {
    num: '12',
    pillar: 'reader',
    icon: 'ri-puzzle-line',
    title: 'Extension Support',
    summary:
      'Expand Android Mobile catalogues with modular Aniyomi-compatible repository extensions, custom mirrors, and external scrapers directly inside the app.',
    spec: 'ANIYOMI COMPATIBLE (ANDROID)',
  },
  {
    num: '13',
    pillar: 'playback',
    icon: 'ri-subtitles-line',
    title: 'Subtitle Translator (50+ Languages)',
    summary:
      'Enjoy anime in 50+ languages with real-time subtitle translation, dual subtitles, and smart local caching for zero repeat data usage.',
    spec: 'DUAL SUBS · LOCAL CACHE',
  },
  {
    num: '14',
    pillar: 'playback',
    icon: 'ri-hd-line',
    title: 'Video Upscaler Feature',
    summary:
      'Sharpen line art, boost contrast, and enhance color vibrancy on Android using real-time GPU filtering plus offline MP4 upscaling export.',
    spec: 'GPU SHADERS · MP4 EXPORT',
  },
  {
    num: '15',
    pillar: 'playback',
    icon: 'ri-server-line',
    title: 'Torrent Server',
    summary:
      'Stream high-bitrate Blu-ray anime releases directly through the integrated torrent streaming engine without waiting for full file downloads.',
    spec: 'HIGH-BITRATE DIRECT STREAM',
  },
];

const PILLARS = [
  {
    id: 'playback',
    code: '01',
    title: 'Playback & Engine',
    kicker: 'STREAM · UPSCALING · SUBTITLES',
    items: ALL_CAPABILITIES.filter((c) => c.pillar === 'playback'),
  },
  {
    id: 'social',
    code: '02',
    title: 'Watch Rooms & Lounge',
    kicker: 'CO-WATCH · FRIENDS · BADGES',
    items: ALL_CAPABILITIES.filter((c) => c.pillar === 'social'),
  },
  {
    id: 'reader',
    code: '03',
    title: 'Manga, Novels & Offline',
    kicker: 'MANGA · 880+ NOVELS · EXTENSIONS',
    items: ALL_CAPABILITIES.filter((c) => c.pillar === 'reader'),
  },
  {
    id: 'privacy',
    code: '04',
    title: 'Privacy & Security',
    kicker: 'PIN LOCK · PRIVATE MODE · ZERO ADS',
    items: ALL_CAPABILITIES.filter((c) => c.pillar === 'privacy'),
  },
];

export default function FeaturesMatrix({ version = '1.4.1' }) {
  const [viewMode, setViewMode] = useState('chapters');
  const [activePillar, setActivePillar] = useState('reader');
  const [spoilerRevealed, setSpoilerRevealed] = useState(false);
  const [readerTheme, setReaderTheme] = useState('amoled');
  const [ttsSpeed, setTtsSpeed] = useState('1.25x');
  const [privateModeDemo, setPrivateModeDemo] = useState(true);
  const [dualSubDemo, setDualSubDemo] = useState(true);
  const [readerShot, setReaderShot] = useState('manga');

  const currentPillar = PILLARS.find((p) => p.id === activePillar) || PILLARS[0];

  const readerCaptureMap = {
    manga: {
      src: '/images/manga.jpeg',
      alt: 'AniWings Manga tab featuring Kengan Omega, The Fragrant Flower Blooms with Dignity, and provider filters',
    },
    novel: {
      src: '/images/novel.jpeg',
      alt: 'AniWings Light Novels library featuring 880+ official light novels including Re:ZERO and Classroom of the Elite',
    },
    details: {
      src: '/images/details.jpeg',
      alt: 'AniWings series details screen with Read Manga, Light Novel, and Continue on TV quick jumps',
    },
    schedule: {
      src: '/images/schedule.jpeg',
      alt: 'AniWings weekly broadcast schedule timeline',
    },
  };

  const activeCapture = readerCaptureMap[readerShot] || readerCaptureMap.manga;

  return (
    <section className="section-features" id="section-features">
      <div className="aw-container">
        <div className="features-top">
          <div>
            <span className="section-kicker">02 // WHAT SHIPS IN v{version}</span>
            <h2 className="section-heading">Anime, Manga, Light Novels &amp; Social in one client.</h2>
            <p className="section-sub">
              Explore by subsystem—including Manga &amp; 880+ Light Novels—or inspect all 15 capabilities below.
            </p>
          </div>

          <div className="features-view-toggle" role="group" aria-label="Feature layout toggle">
            <button
              type="button"
              className={`view-toggle-btn${viewMode === 'chapters' ? ' is-active' : ''}`}
              onClick={() => setViewMode('chapters')}
            >
              <i className="ri-layout-left-2-line" aria-hidden="true"></i>
              <span>Interactive Modules</span>
            </button>
            <button
              type="button"
              className={`view-toggle-btn${viewMode === 'all' ? ' is-active' : ''}`}
              onClick={() => setViewMode('all')}
            >
              <i className="ri-list-check-2" aria-hidden="true"></i>
              <span>All 15 Specs</span>
            </button>
          </div>
        </div>

        {viewMode === 'chapters' ? (
          <div className="chapters-shell">
            <div className="chapters-tabs" role="tablist" aria-label="Feature subsystems">
              {PILLARS.map((pillar) => {
                const isActive = pillar.id === activePillar;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`chapter-tab${isActive ? ' is-active' : ''}`}
                    onClick={() => setActivePillar(pillar.id)}
                  >
                    <span className="chapter-tab__num">{pillar.code}</span>
                    <span className="chapter-tab__label">{pillar.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="chapters-body">
              <div className="chapters-list">
                <div className="chapters-list__meta">{currentPillar.kicker}</div>
                {currentPillar.items.map((item) => (
                  <div className="chapter-item" key={item.num}>
                    <div className="chapter-item__head">
                      <span className="chapter-item__icon">
                        <i className={item.icon} aria-hidden="true"></i>
                      </span>
                      <div className="chapter-item__titles">
                        <h3>{item.title}</h3>
                        <span className="chapter-item__spec">{item.spec}</span>
                      </div>
                      <span className="chapter-item__num">{item.num}</span>
                    </div>
                    <p className="chapter-item__desc">{item.summary}</p>
                  </div>
                ))}
              </div>

              <div className="chapters-workbench">
                {activePillar === 'playback' && (
                  <div className="workbench-card">
                    <div className="workbench-card__bar">
                      <span>PLAYBACK TELEMETRY</span>
                      <span className="wb-status-ok">CDN + DOH READY</span>
                    </div>

                    <div className="wb-seekbar-box">
                      <div className="wb-seekbar-top">
                        <span>Chapter Detection &amp; Auto-Scrobble</span>
                        <strong>85% Threshold</strong>
                      </div>
                      <div className="wb-seekbar">
                        <span className="wb-seekbar__op" title="Opening Skip Segment" />
                        <span className="wb-seekbar__fill" />
                        <span className="wb-seekbar__scrobble" title="85% MAL/AniList Scrobble Trigger" />
                      </div>
                      <div className="wb-seekbar-legend">
                        <span>01:30 OP Auto-Skipped (+ Undo)</span>
                        <span>85% Auto-Scrobble Sync</span>
                      </div>
                    </div>

                    <div className="wb-control-row">
                      <div>
                        <strong>Dual Subtitle Output</strong>
                        <p>Cached locally in 50+ languages</p>
                      </div>
                      <button
                        type="button"
                        className={`wb-switch${dualSubDemo ? ' is-on' : ''}`}
                        onClick={() => setDualSubDemo((v) => !v)}
                        aria-pressed={dualSubDemo}
                      >
                        {dualSubDemo ? 'EN + JP ON' : 'EN ONLY'}
                      </button>
                    </div>

                    <div className="wb-sub-preview">
                      <p className="wb-sub-en">&ldquo;Set your heart ablaze.&rdquo;</p>
                      {dualSubDemo && <p className="wb-sub-jp">「心を燃やせ」</p>}
                    </div>

                    <div className="wb-grid-metrics">
                      <div>
                        <span>AUDIO TRACKS</span>
                        <strong>SUB / DUB / IN</strong>
                      </div>
                      <div>
                        <span>UPSCALER</span>
                        <strong>Real-Time GPU + MP4</strong>
                      </div>
                      <div>
                        <span>TORRENT</span>
                        <strong>Direct Stream Engine</strong>
                      </div>
                    </div>
                  </div>
                )}

                {activePillar === 'social' && (
                  <div className="workbench-card">
                    <div className="workbench-card__bar">
                      <span>WATCH ROOM &amp; LOUNGE PREVIEW</span>
                      <span className="wb-status-ok">SYNCED · 0.02s DRIFT</span>
                    </div>

                    <div className="wb-room-banner">
                      <div>
                        <span className="wb-room-tag">WATCH ROOM · MUGEN TRAIN</span>
                        <h4>Party Sync + Mini-Chat</h4>
                      </div>
                      <span className="wb-live-pill">4 Watching</span>
                    </div>

                    <div className="wb-chat-feed">
                      <div className="wb-chat-msg">
                        <div className="wb-chat-meta">
                          <strong>Sora</strong>
                          <span className="wb-staff-badge">VERIFIED</span>
                          <span className="wb-time">21:14</span>
                        </div>
                        <p>
                          Tap the spoiler block from tonight&rsquo;s episode:{' '}
                          <button
                            type="button"
                            className={`wb-spoiler${spoilerRevealed ? ' is-revealed' : ''}`}
                            onClick={() => setSpoilerRevealed((v) => !v)}
                          >
                            {spoilerRevealed
                              ? 'Rengoku unleashes Ninth Form: Purgatory!'
                              : 'Spoiler — click to reveal'}
                          </button>
                        </p>
                      </div>

                      <div className="wb-chat-msg">
                        <div className="wb-chat-meta">
                          <strong>Ren</strong>
                          <span className="wb-badge-tag">PERMANENT BADGE</span>
                          <span className="wb-read-tick">
                            <i className="ri-check-double-line" aria-hidden="true"></i> Read
                          </span>
                        </div>
                        <p>Swiped to reply · Continue on TV &amp; media share cards active in #global-chat.</p>
                      </div>
                    </div>

                    <div className="wb-poll-card">
                      <div className="wb-poll-head">
                        <span>#global-chat Poll · Next Group Reading</span>
                        <span>72%</span>
                      </div>
                      <div className="wb-poll-bar">
                        <span style={{ width: '72%' }} />
                      </div>
                    </div>
                  </div>
                )}

                {activePillar === 'reader' && (
                  <div className="workbench-card">
                    <div className="workbench-card__bar">
                      <span>MANGA, NOVELS &amp; OFFLINE READER</span>
                      <span className="wb-status-ok">880+ NOVELS · CBZ/PDF</span>
                    </div>

                    <div className="wb-reader-controls">
                      <div className="wb-chip-group">
                        {[
                          { id: 'amoled', label: 'AMOLED Black' },
                          { id: 'sepia', label: 'Warm Sepia' },
                          { id: 'light', label: 'Paper Light' },
                        ].map((theme) => (
                          <button
                            key={theme.id}
                            type="button"
                            className={`wb-mini-chip${readerTheme === theme.id ? ' is-active' : ''}`}
                            onClick={() => setReaderTheme(theme.id)}
                          >
                            {theme.label}
                          </button>
                        ))}
                      </div>
                      <div className="wb-chip-group">
                        {['1.0x', '1.25x', '1.5x'].map((spd) => (
                          <button
                            key={spd}
                            type="button"
                            className={`wb-mini-chip${ttsSpeed === spd ? ' is-active' : ''}`}
                            onClick={() => setTtsSpeed(spd)}
                          >
                            TTS {spd}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={`wb-novel-preview theme-${readerTheme}`}>
                      <span className="wb-novel-ch">LIGHT NOVEL READER · READ-ALOUD {ttsSpeed}</span>
                      <p>
                        Switch smoothly between Manga, Manhwa, and 880+ Light Novels with offline
                        chapter &amp; volume downloads, true AMOLED black mode, and hands-free TTS.
                      </p>
                    </div>

                    <div className="wb-screen-switcher">
                      <button
                        type="button"
                        className={`wb-mini-chip${readerShot === 'manga' ? ' is-active' : ''}`}
                        onClick={() => setReaderShot('manga')}
                      >
                        Manga Hub
                      </button>
                      <button
                        type="button"
                        className={`wb-mini-chip${readerShot === 'novel' ? ' is-active' : ''}`}
                        onClick={() => setReaderShot('novel')}
                      >
                        Light Novels (880+)
                      </button>
                      <button
                        type="button"
                        className={`wb-mini-chip${readerShot === 'details' ? ' is-active' : ''}`}
                        onClick={() => setReaderShot('details')}
                      >
                        Anime → Manga/Novel
                      </button>
                      <button
                        type="button"
                        className={`wb-mini-chip${readerShot === 'schedule' ? ' is-active' : ''}`}
                        onClick={() => setReaderShot('schedule')}
                      >
                        Schedule
                      </button>
                    </div>

                    <div className="wb-capture-row">
                      <img
                        src={activeCapture.src}
                        alt={activeCapture.alt}
                        className="wb-capture-img"
                      />
                      <div className="wb-capture-notes">
                        <strong>Manga, Light Novels &amp; Sync</strong>
                        <ul>
                          <li>Manga providers: Saitama, Sukuna, Jinwoo, Denji</li>
                          <li>880+ official Light Novels via Ainz library</li>
                          <li>Direct &ldquo;Read Manga&rdquo; &amp; &ldquo;Light Novel&rdquo; links on series pages</li>
                          <li>Offline Library Mode + AniList/MAL/Kitsu/AniDB sync</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {activePillar === 'privacy' && (
                  <div className="workbench-card">
                    <div className="workbench-card__bar">
                      <span>SECURITY &amp; PRIVACY AUDIT</span>
                      <span className="wb-status-ok">NO ROOT REQUIRED</span>
                    </div>

                    <div className="wb-control-row">
                      <div>
                        <strong>Private Mode Session</strong>
                        <p>Browse and watch without recording local history</p>
                      </div>
                      <button
                        type="button"
                        className={`wb-switch${privateModeDemo ? ' is-on' : ''}`}
                        onClick={() => setPrivateModeDemo((v) => !v)}
                        aria-pressed={privateModeDemo}
                      >
                        {privateModeDemo ? 'PRIVATE ON' : 'STANDARD'}
                      </button>
                    </div>

                    <div className="wb-pin-card">
                      <div className="wb-pin-label">
                        <i className="ri-lock-password-line" aria-hidden="true"></i>
                        <span>4-Digit App PIN Lock</span>
                      </div>
                      <div className="wb-pin-dots" aria-label="PIN Lock indicator">
                        <span className="filled" />
                        <span className="filled" />
                        <span className="filled" />
                        <span className="filled" />
                      </div>
                    </div>

                    <div className="wb-audit-list">
                      <div className="wb-audit-row">
                        <i className="ri-checkbox-circle-line" aria-hidden="true"></i>
                        <div>
                          <strong>Zero Mandatory Accounts</strong>
                          <span>
                            Open AniWings and watch anime or read manga and light novels right away—no forced sign-up required.
                          </span>
                        </div>
                      </div>
                      <div className="wb-audit-row">
                        <i className="ri-checkbox-circle-line" aria-hidden="true"></i>
                        <div>
                          <strong>No Root &amp; No Invasive Permissions</strong>
                          <span>
                            Built to run cleanly across Android, iOS, TV, Windows, and Linux with zero malware or spyware bloat.
                          </span>
                        </div>
                      </div>
                      <div className="wb-audit-row">
                        <i className="ri-checkbox-circle-line" aria-hidden="true"></i>
                        <div>
                          <strong>Zero Forced Video Ads or Pop-ups</strong>
                          <span>
                            Core playback and reading remain completely uninterrupted without pop-ups, redirects, or mid-rolls.
                          </span>
                        </div>
                      </div>
                      <div className="wb-audit-row">
                        <i className="ri-shield-check-line" aria-hidden="true"></i>
                        <div>
                          <strong>Signed &amp; VirusTotal Verified APK (0 / 66)</strong>
                          <span>
                            <code>AniWings-universal.apk</code> (<code>com.aniwings.app</code>) is signed by{' '}
                            <code>CN:AniWings, O:AniWings, OU:Android</code> (Thumbprint{' '}
                            <code>6ebd252b...65005</code>) with{' '}
                            <a
                              href="https://www.virustotal.com/gui/file/3d4f5c949ce6737ceb3536f927199b94985f94278f3148c2d8cecb6d9ceb8236/detection"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="wb-inline-link"
                            >
                              0 / 66 flags on VirusTotal
                            </a>
                            .
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="all-specs-grid">
            {ALL_CAPABILITIES.map((item) => (
              <article className="spec-card" key={item.num}>
                <div className="spec-card__top">
                  <span className="spec-card__num">{item.num}</span>
                  <span className="spec-card__tag">{item.spec}</span>
                </div>
                <div className="spec-card__title-row">
                  <i className={item.icon} aria-hidden="true"></i>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
