import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

const DEFAULT_UPDATE_DATA = {
  version: '1.4.1',
  url: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/v1.4.1/AniWings-universal.apk',
  universalUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/v1.4.1/AniWings-universal.apk',
  arm64Url: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/v1.4.1/AniWings-arm64-v8a.apk',
  armv7Url: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/v1.4.1/AniWings-armeabi-v7a.apk',
  iosUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/ios-v1.4.1/AniWings-ios.ipa',
  windowsUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2-setup.exe',
  linuxUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/linux-v1.3.2/aniwings-desktop-linux-v1.3.2.AppImage',
  mandatory: true,
  releaseNotes:
    '• Added Android Picture-in-Picture (PiP), Novel Read-Aloud TTS, and AMOLED themes.\n• Smarter OP/ED/Recap auto-skip with Undo & seekbar markers, plus 85% auto-scrobble.\n• Redesigned Watch Room with live party mini-chat & episode sync, plus auto next-episode Wi-Fi downloads.\n• Added custom watchlist collections, offline library mode, AniWings Wrapped, App PIN lock & Private Mode.\n• Upgraded Lounge & Friend Chat: fixed spacing/auto-scroll, blue read ticks, online indicators, real-time mention & friend alerts, verified staff badges, role pings, polls, media share cards, spoilers, swipe-to-reply, message editing, and the new Permanent Badge system.',
  minVersion: '1.4.1',
  fileSize: '198.5 MB',
  updatedAt: '2026-12-16',
  appName: 'aniwingsofficial-app',
  displayName: 'AniWings',
  githubUser: 'aniwingsofficial-app',
  githubRepo: 'aniwings',
  githubUrl: 'https://github.com/aniwingsofficial-app/aniwings',
  updateJsonUrl: 'https://raw.githubusercontent.com/aniwingsofficial-app/aniwings/main/web/public/update.json',
  fallbackUpdateJsonUrl: 'https://aniwings-app.pages.dev/update.json',
  ios: {
    version: '1.4.1',
    tag: 'ios-v1.4.1',
    url: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/ios-v1.4.1/AniWings-ios.ipa',
    ipaUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/ios-v1.4.1/AniWings-ios.ipa',
    fileName: 'AniWings-ios.ipa',
    mandatory: true,
    releaseNotes:
      '• Added AMOLED themes, smarter OP/ED/Recap auto-skip (with Undo & seekbar markers), and 85% auto-scrobble.\n• Redesigned Watch Room with live party mini-chat & episode sync, plus auto next-episode Wi-Fi downloads.\n• Added custom watchlist collections, offline library mode, AniWings Wrapped, App PIN lock & Private Mode.\n• Upgraded Lounge & Friend Chat: fixed spacing/auto-scroll, blue read ticks, online indicators, real-time mention & friend alerts, verified staff badges, role pings, polls, media share cards, spoilers, swipe-to-reply, message editing, and the new Permanent Badge system.\n• Also brings AniWings Lounge (#announcements & #global-chat), Friends & DMs, and 27 app languages to iOS.',
    sideloadNote:
      '📱 iOS Users (AniWings-ios.ipa): Download the .ipa and install it using SideStore, AltStore, Sideloadly, Feather, or TrollStore.',
    minVersion: '1.4.1',
    fileSize: '59.8 MB',
    updatedAt: '2026-12-16',
    appName: 'AniWings iOS',
  },
  tv: {
    version: '1.3.6',
    tag: 'tv-v1.3.6',
    url: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/tv-v1.3.6/aniwings-tv-v1.3.6-universal.apk',
    universalUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/tv-v1.3.6/aniwings-tv-v1.3.6-universal.apk',
    arm64Url: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/tv-v1.3.6/aniwings-tv-v1.3.6-arm64-v8a.apk',
    armv7Url: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/tv-v1.3.6/aniwings-tv-v1.3.6-armeabi-v7a.apk',
    mandatory: true,
    releaseNotes:
      '• Login was fixed properly for Android TV.\n• Minor bug fixes and general TV performance improvements.',
    minVersion: '1.3.6',
    fileSize: '70.6 MB',
    updatedAt: '2026-12-19',
    appName: 'AniWings TV',
  },
  windows: {
    version: '1.3.2',
    tag: 'windows-v1.3.2',
    url: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2-setup.exe',
    setupUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2-setup.exe',
    exeUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2.exe',
    portableUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2-portable.zip',
    setupFileName: 'aniwings-desktop-windows-v1.3.2-setup.exe',
    exeFileName: 'aniwings-desktop-windows-v1.3.2.exe',
    portableFileName: 'aniwings-desktop-windows-v1.3.2-portable.zip',
    mandatory: true,
    releaseNotes:
      '• Seamless library synchronization and effortless data import/export via OAuth and username on MyAnimeList (MAL) and AniList.\n• General bug fixes, stability improvements, and desktop optimizations.',
    minVersion: '1.3.2',
    fileSize: '60.0 MB',
    updatedAt: '2026-11-26',
    appName: 'AniWings Windows',
  },
  linux: {
    version: '1.3.2',
    tag: 'linux-v1.3.2',
    url: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/linux-v1.3.2/aniwings-desktop-linux-v1.3.2.AppImage',
    appImageUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/linux-v1.3.2/aniwings-desktop-linux-v1.3.2.AppImage',
    appImageFileName: 'aniwings-desktop-linux-v1.3.2.AppImage',
    mandatory: true,
    releaseNotes:
      '• Seamless library synchronization and effortless data import/export via OAuth and username on MyAnimeList (MAL) and AniList.\n• General bug fixes, stability improvements, and desktop optimizations.',
    minVersion: '1.3.2',
    fileSize: '42.7 MB',
    updatedAt: '2026-11-26',
    appName: 'AniWings Linux',
  },
  desktop: {
    version: '1.3.2',
    tag: 'windows-v1.3.2',
    url: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2-setup.exe',
    windowsUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2-setup.exe',
    windowsSetupUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2-setup.exe',
    windowsExeUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2.exe',
    windowsPortableUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2-portable.zip',
    linuxUrl: 'https://github.com/aniwingsofficial-app/aniwings/releases/download/linux-v1.3.2/aniwings-desktop-linux-v1.3.2.AppImage',
    windowsSetupFileName: 'aniwings-desktop-windows-v1.3.2-setup.exe',
    windowsExeFileName: 'aniwings-desktop-windows-v1.3.2.exe',
    windowsFileName: 'aniwings-desktop-windows-v1.3.2-setup.exe',
    linuxFileName: 'aniwings-desktop-linux-v1.3.2.AppImage',
    mandatory: true,
    releaseNotes:
      '• Seamless library synchronization and effortless data import/export via OAuth and username on MyAnimeList (MAL) and AniList.\n• General bug fixes, stability improvements, and desktop optimizations.',
    minVersion: '1.3.2',
    fileSize: '42.7 MB - 77.9 MB',
    updatedAt: '2026-11-26',
    appName: 'AniWings Desktop',
  },
  downloadStats: {
    total: 9701,
    mobile: 8618,
    tv: 1002,
    windows: 51,
    linux: 13,
    desktop: 64,
    ios: 17,
  },
};

function ScrollManager() {
  const { pathname, hash, state } = useLocation();

  useEffect(() => {
    if (state?.scrollTo) {
      return;
    }

    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, hash, state]);

  return null;
}

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setProgress(ratio);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

function App() {
  const [updateData, setUpdateData] = useState(DEFAULT_UPDATE_DATA);

  useEffect(() => {
    let isMounted = true;

    async function loadUpdateInfo() {
      try {
        const res = await fetch(`/update.json?t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP status: ${res.status}`);
        const data = await res.json();
        if (isMounted && data && typeof data === 'object') {
          setUpdateData((prev) => ({ ...prev, ...data }));
        }
      } catch (err) {
        console.warn('Using bundled release metadata:', err);
      }
    }

    loadUpdateInfo();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Router>
      <ScrollManager />
      <AppShell updateData={updateData} />
    </Router>
  );
}

function AppShell({ updateData }) {
  return (
    <div className="app-container">
      <ScrollProgressBar />
      <Navbar version={updateData?.version || '1.4.1'} />
      <Routes>
        <Route path="/" element={<Home updateData={updateData} />} />
        <Route path="*" element={<Home updateData={updateData} />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
