import { useState, useEffect } from 'react';
import CountUp from './CountUp';

function LinuxIcon({ className = '', style = {} }) {
  return (
    <svg
      className={`linux-icon ${className}`}
      style={{ display: 'inline-block', verticalAlign: '-0.15em', ...style }}
      role="img"
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="currentColor"
    >
      <title>Linux</title>
      <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z" />
    </svg>
  );
}

function detectClientOS() {
  if (typeof navigator === 'undefined') return 'android';
  const ua = (navigator.userAgent || '').toLowerCase();
  if (/android/.test(ua)) return 'android';
  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  if (/win/.test(ua)) return 'windows';
  if (/linux/.test(ua)) return 'linux';
  return 'android';
}

const RELEASE_INTEGRITY = {
  mobileVersion: '1.4.2',
  mobileCode: '23',
  packageName: 'com.aniwings.app',
  mainActivity: 'com.aniwings.app.IntroActivity',
  minSdk: '24',
  targetSdk: '36',
  universalSize: '204.35 MB (214,272,863 bytes)',
  universalSha256: 'ff9947d19250002a4037a65c41ead2ef9c93aaf93a728799dcaa50ff36fbcf31',
  arm64Sha256: '8b4558595749961059608198e61c7028abcec62b56500a8634aa3da1a8d4d80b',
  armv7Sha256: '0ba743c2473dc2be42321d4e2e2e2b7e2738fda03d281163aa63ad7b0b991d30',
  iosSha256: 'a9b40231fca4109b85a0bf34e22bd080c615cefe363a8e1731f1c199ba88f551',
  iosSize: '61.76 MB (64,758,029 bytes)',
  tvVersion: '1.4.0',
  tvCode: '21',
  tvPackageName: 'com.example.aniwings',
  tvUniversalSize: '71.45 MB (74,924,328 bytes)',
  tvUniversalSha256: '4d42846dadb316a6d6a822fc34d13b6ca7ae22a2efa65d722817032efadb1507',
  tvArm64Sha256: '9b47a20418d0ce1413d2acd1e0ddbf91185e2259d14c65f861603313a3315eae',
  tvArmv7Sha256: '2c7ceb0c2b1188ebe1245e8285d6d0e48689f0f37d904e45b4e065cddabfd37e',
  vtMobileUrl:
    'https://www.virustotal.com/gui/file/ff9947d19250002a4037a65c41ead2ef9c93aaf93a728799dcaa50ff36fbcf31',
  vtTvUrl:
    'https://www.virustotal.com/gui/file/4d42846dadb316a6d6a822fc34d13b6ca7ae22a2efa65d722817032efadb1507',
};

export default function DownloadHub({
  updateData,
  downloadStats,
  highlightedPlatform,
}) {
  const [selectedOS, setSelectedOS] = useState('android');
  const [cardTabs, setCardTabs] = useState({
    android: 'notes',
    ios: 'notes',
    tv: 'notes',
    windows: 'notes',
    linux: 'notes',
  });
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleCopyValue = (key, value) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(key);
    setTimeout(() => setCopiedField((prev) => (prev === key ? null : prev)), 1800);
  };

  useEffect(() => {
    setSelectedOS(highlightedPlatform || detectClientOS());
  }, [highlightedPlatform]);

  const setCardTab = (id, tab) => {
    setCardTabs((prev) => ({ ...prev, [id]: tab }));
  };

  const DEFAULT_GITHUB_RELEASE_URL =
    'https://github.com/aniwingsofficial-app/aniwings/releases/download/v1.4.2/AniWings-universal.apk';
  const DEFAULT_IOS_RELEASE_URL =
    'https://github.com/aniwingsofficial-app/aniwings/releases/download/ios-v1.4.2/AniWings-ios.ipa';
  const DEFAULT_TV_RELEASE_URL =
    'https://github.com/aniwingsofficial-app/aniwings/releases/download/tv-v1.4.0/aniwings-tv-v1.4.0-universal.apk';
  const DEFAULT_WINDOWS_SETUP_URL =
    'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2-setup.exe';
  const DEFAULT_WINDOWS_EXE_URL =
    'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2.exe';
  const DEFAULT_WINDOWS_PORTABLE_URL =
    'https://github.com/aniwingsofficial-app/aniwings/releases/download/windows-v1.3.2/aniwings-desktop-windows-v1.3.2-portable.zip';
  const DEFAULT_LINUX_APPIMAGE_URL =
    'https://github.com/aniwingsofficial-app/aniwings/releases/download/linux-v1.3.2/aniwings-desktop-linux-v1.3.2.AppImage';

  const androidVersion = updateData?.version || '1.4.2';
  const downloadUrl = updateData?.url || DEFAULT_GITHUB_RELEASE_URL;
  const universalDownloadUrl = updateData?.universalUrl || downloadUrl;
  const arm64DownloadUrl = updateData?.arm64Url || downloadUrl;
  const armv7DownloadUrl = updateData?.armv7Url || updateData?.armV7Url || downloadUrl;
  const fileSize = updateData?.fileSize || '204.3 MB';
  const updatedAt = updateData?.updatedAt || '2026-12-31';
  const releaseNotes = updateData?.releaseNotes;

  const iosData = updateData?.ios;
  const iosDownloadUrl = iosData?.ipaUrl || iosData?.url || updateData?.iosUrl || DEFAULT_IOS_RELEASE_URL;
  const iosFileSize = iosData?.fileSize || '61.8 MB';
  const iosVersion = iosData?.version || '1.4.2';
  const iosUpdatedAt = iosData?.updatedAt || '2026-12-31';
  const iosReleaseNotes = iosData?.releaseNotes;

  const tvData = updateData?.tv;
  const tvDownloadUrl = tvData?.url || updateData?.tvUrl || DEFAULT_TV_RELEASE_URL;
  const tvUniversalDownloadUrl = tvData?.universalUrl || updateData?.tvUniversalUrl || tvDownloadUrl;
  const tvArm64DownloadUrl = tvData?.arm64Url || updateData?.tvArm64Url || tvDownloadUrl;
  const tvArmv7DownloadUrl = tvData?.armv7Url || updateData?.tvArmv7Url || tvDownloadUrl;
  const tvFileSize = tvData?.fileSize || '71.5 MB';
  const tvVersion = tvData?.version || '1.4.0';
  const tvUpdatedAt = tvData?.updatedAt || '2026-12-31';

  const windowsData = updateData?.windows || updateData?.desktop?.windows || updateData?.desktop;
  const windowsSetupDownloadUrl =
    windowsData?.setupUrl || windowsData?.windowsSetupUrl || DEFAULT_WINDOWS_SETUP_URL;
  const windowsExeDownloadUrl =
    windowsData?.exeUrl ||
    windowsData?.windowsExeUrl ||
    windowsData?.windowsUrl ||
    DEFAULT_WINDOWS_EXE_URL;
  const windowsPortableZipDownloadUrl =
    windowsData?.portableUrl || windowsData?.windowsPortableUrl || DEFAULT_WINDOWS_PORTABLE_URL;
  const windowsFileSize = windowsData?.fileSize || '60.0 MB';
  const windowsVersion = windowsData?.version || '1.3.2';
  const windowsUpdatedAt = windowsData?.updatedAt || '2026-11-26';
  const windowsReleaseNotes = windowsData?.releaseNotes;

  const linuxData = updateData?.linux || updateData?.desktop?.linux;
  const linuxAppImageDownloadUrl =
    linuxData?.appImageUrl || linuxData?.linuxUrl || DEFAULT_LINUX_APPIMAGE_URL;
  const linuxFileSize = linuxData?.fileSize || '42.7 MB';
  const linuxVersion = linuxData?.version || '1.3.2';
  const linuxUpdatedAt = linuxData?.updatedAt || '2026-11-26';
  const linuxReleaseNotes = linuxData?.releaseNotes;

  const linuxFileName = linuxData?.appImageFileName || `aniwings-desktop-linux-v${linuxVersion}.AppImage`;
  const linuxCmd = `chmod +x ${linuxFileName} && ./${linuxFileName}`;

  const handleCopyLinuxCmd = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(linuxCmd).catch(() => {});
    }
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1800);
  };

  const spotlightMap = {
    android: {
      name: 'Android Mobile',
      version: `v${androidVersion}`,
      size: fileSize,
      file: 'AniWings-universal.apk',
      url: universalDownloadUrl,
      note: 'Universal APK with Discord RPC (Mobile-only), Custom DNS, Lucky Wheel & TV Companion.',
    },
    ios: {
      name: 'iOS (iPhone & iPad)',
      version: `v${iosVersion}`,
      size: iosFileSize,
      file: 'AniWings-ios.ipa',
      url: iosDownloadUrl,
      note: 'Install via SideStore, AltStore, Sideloadly, Feather, or TrollStore. Includes Discord RPC & Custom DNS.',
    },
    tv: {
      name: 'Android TV & Google TV',
      version: `v${tvVersion}`,
      size: tvFileSize,
      file: `aniwings-tv-v${tvVersion}-universal.apk`,
      url: tvUniversalDownloadUrl,
      note: 'Dark cinema redesign with Continue on TV, Night Queue auto-play, QR login & Custom DNS.',
    },
    windows: {
      name: 'Windows 10 & 11 (64-bit)',
      version: `v${windowsVersion}`,
      size: windowsFileSize,
      file: `aniwings-desktop-windows-v${windowsVersion}-setup.exe`,
      url: windowsSetupDownloadUrl,
      note: 'Native 64-bit desktop client with MAL/AniList OAuth sync & built-in Custom DNS.',
    },
    linux: {
      name: 'Linux (x86_64 AppImage)',
      version: `v${linuxVersion}`,
      size: linuxFileSize,
      file: linuxFileName,
      url: linuxAppImageDownloadUrl,
      note: 'Universal AppImage for Ubuntu, Debian, Fedora, Arch with MAL/AniList sync & Custom DNS.',
    },
  };

  const spotlight = spotlightMap[selectedOS] || spotlightMap.android;
  const desktopPlusIos =
    (downloadStats.windows || 0) + (downloadStats.linux || 0) + (downloadStats.ios || 0);

  return (
    <section className="section-downloads" id="section-download">
      <div className="aw-container">
        <div className="dl-header">
          <div>
            <span className="section-kicker">03 // OFFICIAL RELEASE HUB</span>
            <h2 className="section-heading">Download AniWings</h2>
            <p className="section-sub">
              Direct official binaries verified across Android, iOS, Android TV, Windows, and Linux.
            </p>
          </div>

          <div className="dl-stats-strip">
            <div className="dl-stat-box">
              <span className="dl-stat-box__label">TOTAL INSTALLS</span>
              <strong className="dl-stat-box__val">
                <CountUp value={downloadStats.total} suffix="+" />
              </strong>
            </div>
            <div className="dl-stat-box">
              <span className="dl-stat-box__label">MOBILE APK</span>
              <strong className="dl-stat-box__val">
                <CountUp value={downloadStats.mobile} suffix="+" />
              </strong>
            </div>
            <div className="dl-stat-box">
              <span className="dl-stat-box__label">ANDROID TV</span>
              <strong className="dl-stat-box__val">
                <CountUp value={downloadStats.tv} suffix="+" />
              </strong>
            </div>
            <div className="dl-stat-box">
              <span className="dl-stat-box__label">WIN · LINUX · IOS</span>
              <strong className="dl-stat-box__val">
                <CountUp value={desktopPlusIos} suffix="+" />
              </strong>
            </div>
          </div>
        </div>

        {/* Interactive OS Spotlight Bar */}
        <div className="dl-spotlight">
          <div className="dl-spotlight__tabs" role="tablist" aria-label="Target device selector">
            {[
              { id: 'android', label: 'Android' },
              { id: 'ios', label: 'iOS' },
              { id: 'tv', label: 'Android TV' },
              { id: 'windows', label: 'Windows' },
              { id: 'linux', label: 'Linux' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selectedOS === item.id}
                className={`dl-spotlight__tab${selectedOS === item.id ? ' is-active' : ''}`}
                onClick={() => setSelectedOS(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="dl-spotlight__body">
            <div className="dl-spotlight__info">
              <span className="dl-spotlight__kicker">
                RECOMMENDED BUILD · {spotlight.version} · {spotlight.size}
              </span>
              <h3>{spotlight.name}</h3>
              <p>{spotlight.note}</p>
            </div>
            <a
              href={spotlight.url}
              target="_blank"
              rel="noopener noreferrer"
              className="aw-btn aw-btn--primary aw-btn--lg dl-spotlight__btn"
            >
              <i className="ri-download-2-fill" aria-hidden="true"></i>
              <span>Download {spotlight.file}</span>
            </a>
          </div>
        </div>

        {/* Row 1: Mobile Flagships (2 symmetric columns) */}
        <div className="dl-grid-mobile">
          {/* Android Mobile */}
          <article className={`dl-card${selectedOS === 'android' ? ' is-highlighted' : ''}`} id="dl-android">
            <div className="dl-card__head">
              <div className="dl-card__identity">
                <span className="dl-card__icon dl-card__icon--android">
                  <i className="ri-android-fill" aria-hidden="true"></i>
                </span>
                <div>
                  <h3>Android Mobile</h3>
                  <span className="dl-card__meta">
                    v{androidVersion} · {fileSize} · {(downloadStats.mobile || 0).toLocaleString()}+ downloads
                  </span>
                </div>
              </div>
              <span className="dl-card__pill">v{androidVersion}</span>
            </div>

            <div className="dl-card__actions">
              <a
                href={universalDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dl-btn dl-btn--primary"
              >
                <i className="ri-download-fill" aria-hidden="true"></i>
                <span>Universal APK</span>
                <span className="dl-btn__tag">All Devices</span>
              </a>
              <div className="dl-btn-row">
                <a
                  href={arm64DownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dl-btn dl-btn--secondary"
                >
                  <i className="ri-cpu-line" aria-hidden="true"></i>
                  <span>ARM64 v8a</span>
                  <span className="dl-btn__tag">64-bit</span>
                </a>
                <a
                  href={armv7DownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dl-btn dl-btn--secondary"
                >
                  <i className="ri-smartphone-line" aria-hidden="true"></i>
                  <span>armeabi-v7a</span>
                  <span className="dl-btn__tag">32-bit</span>
                </a>
              </div>
            </div>

            <div className="dl-card__drawer">
              <div className="dl-drawer-tabs">
                <button
                  type="button"
                  className={`dl-drawer-tab${cardTabs.android === 'notes' ? ' is-active' : ''}`}
                  onClick={() => setCardTab('android', 'notes')}
                >
                  Release Notes
                </button>
                <button
                  type="button"
                  className={`dl-drawer-tab${cardTabs.android === 'install' ? ' is-active' : ''}`}
                  onClick={() => setCardTab('android', 'install')}
                >
                  Install Steps
                </button>
                <button
                  type="button"
                  className={`dl-drawer-tab${cardTabs.android === 'verify' ? ' is-active' : ''}`}
                  onClick={() => setCardTab('android', 'verify')}
                >
                  Verify APK
                </button>
                <span className="dl-drawer-date">{updatedAt}</span>
              </div>

              {cardTabs.android === 'notes' ? (
                <p className="dl-drawer-notes">{releaseNotes}</p>
              ) : cardTabs.android === 'install' ? (
                <ol className="dl-drawer-steps">
                  <li>Download Universal APK (recommended) or your device ABI build.</li>
                  <li>Open the APK file and enable &ldquo;Install unknown apps&rdquo; if prompted.</li>
                  <li>Tap Install and launch AniWings — no mandatory login required.</li>
                </ol>
              ) : (
                <div className="dl-drawer-verify">
                  <p>
                    <strong>v{RELEASE_INTEGRITY.mobileVersion} SHA-256:</strong>{' '}
                    <code>{RELEASE_INTEGRITY.universalSha256}</code>
                  </p>
                  <p>
                    On VirusTotal, <code>0</code> detections means zero security vendors flagged the
                    file as malicious (clean).
                  </p>
                  <a href="#apk-verification" className="dl-verify-jump">
                    <span>Inspect verified SHA-256 checksums &amp; VirusTotal below</span>
                    <i className="ri-arrow-down-line" aria-hidden="true"></i>
                  </a>
                </div>
              )}
            </div>
          </article>

          {/* iOS (.ipa) */}
          <article className={`dl-card${selectedOS === 'ios' ? ' is-highlighted' : ''}`} id="dl-ios">
            <div className="dl-card__head">
              <div className="dl-card__identity">
                <span className="dl-card__icon dl-card__icon--ios">
                  <i className="ri-apple-fill" aria-hidden="true"></i>
                </span>
                <div>
                  <h3>iOS (iPhone &amp; iPad)</h3>
                  <span className="dl-card__meta">
                    v{iosVersion} · {iosFileSize} · {(downloadStats.ios || 0).toLocaleString()}+ downloads
                  </span>
                </div>
              </div>
              <span className="dl-card__pill">v{iosVersion}</span>
            </div>

            <div className="dl-card__actions">
              <a
                href={iosDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dl-btn dl-btn--primary"
              >
                <i className="ri-apple-fill" aria-hidden="true"></i>
                <span>AniWings-ios.ipa</span>
                <span className="dl-btn__tag">Universal IPA</span>
              </a>
              <div className="dl-sideload-note">
                <i className="ri-install-line" aria-hidden="true"></i>
                <span>
                  Install using <strong>SideStore</strong>, <strong>AltStore</strong>,{' '}
                  <strong>Sideloadly</strong>, <strong>Feather</strong>, or <strong>TrollStore</strong>.
                </span>
              </div>
            </div>

            <div className="dl-card__drawer">
              <div className="dl-drawer-tabs">
                <button
                  type="button"
                  className={`dl-drawer-tab${cardTabs.ios === 'notes' ? ' is-active' : ''}`}
                  onClick={() => setCardTab('ios', 'notes')}
                >
                  Release Notes
                </button>
                <button
                  type="button"
                  className={`dl-drawer-tab${cardTabs.ios === 'install' ? ' is-active' : ''}`}
                  onClick={() => setCardTab('ios', 'install')}
                >
                  Sideload Guide
                </button>
                <span className="dl-drawer-date">{iosUpdatedAt}</span>
              </div>

              {cardTabs.ios === 'notes' ? (
                <p className="dl-drawer-notes">{iosReleaseNotes}</p>
              ) : (
                <ol className="dl-drawer-steps">
                  <li>Download <code>AniWings-ios.ipa</code> directly on your iPhone or iPad.</li>
                  <li>Import into SideStore, AltStore, Sideloadly, Feather, or TrollStore.</li>
                  <li>Trust the profile in Settings → General → VPN &amp; Device Management.</li>
                </ol>
              )}
            </div>
          </article>
        </div>

        {/* Row 2: Living Room & Desktop (3 symmetric columns) */}
        <div className="dl-grid-desktop">
          {/* Android TV */}
          <article className={`dl-card${selectedOS === 'tv' ? ' is-highlighted' : ''}`} id="dl-tv">
            <div className="dl-card__head">
              <div className="dl-card__identity">
                <span className="dl-card__icon dl-card__icon--tv">
                  <i className="ri-tv-2-line" aria-hidden="true"></i>
                </span>
                <div>
                  <h3>Android TV</h3>
                  <span className="dl-card__meta">
                    v{tvVersion} · {tvFileSize} · {(downloadStats.tv || 0).toLocaleString()}+
                  </span>
                </div>
              </div>
              <span className="dl-card__pill">v{tvVersion}</span>
            </div>

            <div className="dl-card__actions">
              <a
                href={tvUniversalDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dl-btn dl-btn--primary"
              >
                <i className="ri-download-fill" aria-hidden="true"></i>
                <span>Universal TV APK</span>
                <span className="dl-btn__tag">All TVs</span>
              </a>
              <div className="dl-btn-row">
                <a
                  href={tvArm64DownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dl-btn dl-btn--secondary"
                >
                  <span>ARM64 TV</span>
                </a>
                <a
                  href={tvArmv7DownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dl-btn dl-btn--secondary"
                >
                  <span>ARMv7 TV</span>
                </a>
              </div>
            </div>

            <div className="dl-card__drawer">
              <div className="dl-drawer-tabs">
                <button
                  type="button"
                  className={`dl-drawer-tab${cardTabs.tv === 'notes' ? ' is-active' : ''}`}
                  onClick={() => setCardTab('tv', 'notes')}
                >
                  Release Notes
                </button>
                <button
                  type="button"
                  className={`dl-drawer-tab${cardTabs.tv === 'install' ? ' is-active' : ''}`}
                  onClick={() => setCardTab('tv', 'install')}
                >
                  TV Setup
                </button>
                <span className="dl-drawer-date">{tvUpdatedAt}</span>
              </div>

              {cardTabs.tv === 'notes' ? (
                <p className="dl-drawer-notes">{tvData?.releaseNotes}</p>
              ) : (
                <ol className="dl-drawer-steps">
                  <li>Open <strong>Downloader by AFTVnews</strong> on Android TV / Google TV / Fire TV.</li>
                  <li>Visit <code>aniwings-app.pages.dev</code> or transfer via USB drive.</li>
                  <li>Pair via restored QR Login or use Continue on TV, Night Queue &amp; Custom DNS.</li>
                </ol>
              )}
            </div>
          </article>

          {/* Windows */}
          <article className={`dl-card${selectedOS === 'windows' ? ' is-highlighted' : ''}`} id="dl-windows">
            <div className="dl-card__head">
              <div className="dl-card__identity">
                <span className="dl-card__icon dl-card__icon--windows">
                  <i className="ri-windows-fill" aria-hidden="true"></i>
                </span>
                <div>
                  <h3>Windows (64-bit)</h3>
                  <span className="dl-card__meta">
                    v{windowsVersion} · {windowsFileSize} · {(downloadStats.windows || 0).toLocaleString()}+
                  </span>
                </div>
              </div>
              <span className="dl-card__pill">v{windowsVersion}</span>
            </div>

            <div className="dl-card__actions">
              <a
                href={windowsSetupDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dl-btn dl-btn--primary"
              >
                <i className="ri-windows-fill" aria-hidden="true"></i>
                <span>Windows Setup (.exe)</span>
                <span className="dl-btn__tag">Installer</span>
              </a>
              <div className="dl-btn-row">
                <a
                  href={windowsExeDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dl-btn dl-btn--secondary"
                >
                  <span>Standalone .exe</span>
                </a>
                <a
                  href={windowsPortableZipDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dl-btn dl-btn--secondary"
                >
                  <span>Portable .zip</span>
                </a>
              </div>
            </div>

            <div className="dl-card__drawer">
              <div className="dl-drawer-tabs">
                <button
                  type="button"
                  className={`dl-drawer-tab${cardTabs.windows === 'notes' ? ' is-active' : ''}`}
                  onClick={() => setCardTab('windows', 'notes')}
                >
                  Release Notes
                </button>
                <button
                  type="button"
                  className={`dl-drawer-tab${cardTabs.windows === 'install' ? ' is-active' : ''}`}
                  onClick={() => setCardTab('windows', 'install')}
                >
                  Formats
                </button>
                <span className="dl-drawer-date">{windowsUpdatedAt}</span>
              </div>

              {cardTabs.windows === 'notes' ? (
                <p className="dl-drawer-notes">{windowsReleaseNotes}</p>
              ) : (
                <ol className="dl-drawer-steps">
                  <li><strong>Setup (.exe):</strong> Standard installer with Start Menu &amp; Desktop shortcuts.</li>
                  <li><strong>Standalone (.exe):</strong> Single portable executable, zero install.</li>
                  <li><strong>Portable (.zip):</strong> Extract anywhere and launch <code>aniwings.exe</code>.</li>
                </ol>
              )}
            </div>
          </article>

          {/* Linux */}
          <article className={`dl-card${selectedOS === 'linux' ? ' is-highlighted' : ''}`} id="dl-linux">
            <div className="dl-card__head">
              <div className="dl-card__identity">
                <span className="dl-card__icon dl-card__icon--linux">
                  <LinuxIcon />
                </span>
                <div>
                  <h3>Linux (x86_64)</h3>
                  <span className="dl-card__meta">
                    v{linuxVersion} · {linuxFileSize} · {(downloadStats.linux || 0).toLocaleString()}+
                  </span>
                </div>
              </div>
              <span className="dl-card__pill">v{linuxVersion}</span>
            </div>

            <div className="dl-card__actions">
              <a
                href={linuxAppImageDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dl-btn dl-btn--primary"
              >
                <LinuxIcon />
                <span>Linux (.AppImage)</span>
                <span className="dl-btn__tag">Universal</span>
              </a>

              <div className="dl-terminal-box">
                <code>{linuxCmd}</code>
                <button
                  type="button"
                  className="dl-copy-btn"
                  onClick={handleCopyLinuxCmd}
                  aria-label="Copy Linux launch command"
                >
                  <i className={copiedCmd ? 'ri-check-line' : 'ri-file-copy-line'} aria-hidden="true"></i>
                  <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="dl-card__drawer">
              <div className="dl-drawer-tabs">
                <button
                  type="button"
                  className={`dl-drawer-tab${cardTabs.linux === 'notes' ? ' is-active' : ''}`}
                  onClick={() => setCardTab('linux', 'notes')}
                >
                  Release Notes
                </button>
                <button
                  type="button"
                  className={`dl-drawer-tab${cardTabs.linux === 'install' ? ' is-active' : ''}`}
                  onClick={() => setCardTab('linux', 'install')}
                >
                  Distros
                </button>
                <span className="dl-drawer-date">{linuxUpdatedAt}</span>
              </div>

              {cardTabs.linux === 'notes' ? (
                <p className="dl-drawer-notes">{linuxReleaseNotes}</p>
              ) : (
                <ol className="dl-drawer-steps">
                  <li>Tested on Ubuntu, Debian, Fedora, Arch Linux, and Mint.</li>
                  <li>Run <code>chmod +x</code> on the <code>.AppImage</code> or enable execute in Properties.</li>
                  <li>Hardware-accelerated playback with OAuth MAL/AniList sync &amp; built-in Custom DNS.</li>
                </ol>
              )}
            </div>
          </article>
        </div>

        {/* Release Integrity & VirusTotal Verification Panel */}
        <div className="apk-verify-panel" id="apk-verification">
          <div className="apk-verify-head">
            <div>
              <span className="apk-verify-badge">
                <i className="ri-shield-check-line" aria-hidden="true"></i>
                <span>SHA-256 ALIGNED · VIRUSTOTAL 0 DETECTIONS = CLEAN · v{RELEASE_INTEGRITY.mobileVersion} &amp; TV v{RELEASE_INTEGRITY.tvVersion}</span>
              </span>
              <h3>Release Integrity &amp; VirusTotal Verification</h3>
              <p>
                Verify downloaded binaries against their official GitHub Release SHA-256 checksums.
                On VirusTotal, a <code>0 / N</code> score means <strong>zero vendors flagged any threat (clean)</strong>.
                No private signing keys or certificate credentials are published.
              </p>
            </div>

            <div className="apk-verify-actions">
              <a
                href={RELEASE_INTEGRITY.vtMobileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="aw-btn aw-btn--primary"
              >
                <i className="ri-shield-star-line" aria-hidden="true"></i>
                <span>VirusTotal · Mobile v{RELEASE_INTEGRITY.mobileVersion}</span>
                <i className="ri-external-link-line" aria-hidden="true"></i>
              </a>
              <a
                href={RELEASE_INTEGRITY.vtTvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="aw-btn aw-btn--outline"
              >
                <i className="ri-tv-2-line" aria-hidden="true"></i>
                <span>VirusTotal · TV v{RELEASE_INTEGRITY.tvVersion}</span>
                <i className="ri-external-link-line" aria-hidden="true"></i>
              </a>
            </div>
          </div>

          <div className="apk-verify-grid">
            <div className="apk-verify-card">
              <div className="apk-verify-card__top">
                <span>MOBILE &amp; IOS CHECKSUMS (v{RELEASE_INTEGRITY.mobileVersion})</span>
                <span className="apk-verify-ok">{RELEASE_INTEGRITY.packageName}</span>
              </div>
              <dl className="apk-verify-list">
                <div className="apk-verify-row">
                  <dt>Package &amp; Version</dt>
                  <dd>
                    <code>{RELEASE_INTEGRITY.packageName}</code> · v{RELEASE_INTEGRITY.mobileVersion} (Code {RELEASE_INTEGRITY.mobileCode}) · SDK {RELEASE_INTEGRITY.minSdk}&ndash;{RELEASE_INTEGRITY.targetSdk}
                  </dd>
                </div>
                <div className="apk-verify-row">
                  <dt>AniWings-universal.apk ({RELEASE_INTEGRITY.universalSize})</dt>
                  <dd className="apk-hash-line">
                    <code>{RELEASE_INTEGRITY.universalSha256}</code>
                    <button
                      type="button"
                      className="dl-copy-btn"
                      onClick={() => handleCopyValue('sha256-mobile', RELEASE_INTEGRITY.universalSha256)}
                      aria-label="Copy Mobile Universal APK SHA-256 checksum"
                    >
                      <i className={copiedField === 'sha256-mobile' ? 'ri-check-line' : 'ri-file-copy-line'} aria-hidden="true"></i>
                      <span>{copiedField === 'sha256-mobile' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </dd>
                </div>
                <div className="apk-verify-row">
                  <dt>AniWings-arm64-v8a.apk SHA-256</dt>
                  <dd><code>{RELEASE_INTEGRITY.arm64Sha256}</code></dd>
                </div>
                <div className="apk-verify-row">
                  <dt>AniWings-armeabi-v7a.apk SHA-256</dt>
                  <dd><code>{RELEASE_INTEGRITY.armv7Sha256}</code></dd>
                </div>
                <div className="apk-verify-row">
                  <dt>AniWings-ios.ipa ({RELEASE_INTEGRITY.iosSize})</dt>
                  <dd><code>{RELEASE_INTEGRITY.iosSha256}</code></dd>
                </div>
              </dl>
            </div>

            <div className="apk-verify-card">
              <div className="apk-verify-card__top">
                <span>ANDROID TV CHECKSUMS (v{RELEASE_INTEGRITY.tvVersion})</span>
                <span className="apk-verify-ok">{RELEASE_INTEGRITY.tvPackageName}</span>
              </div>
              <dl className="apk-verify-list">
                <div className="apk-verify-row">
                  <dt>TV Package &amp; Version</dt>
                  <dd>
                    <code>{RELEASE_INTEGRITY.tvPackageName}</code> · v{RELEASE_INTEGRITY.tvVersion} (Code {RELEASE_INTEGRITY.tvCode}) · SDK {RELEASE_INTEGRITY.minSdk}&ndash;{RELEASE_INTEGRITY.targetSdk}
                  </dd>
                </div>
                <div className="apk-verify-row">
                  <dt>aniwings-tv-v1.4.0-universal.apk ({RELEASE_INTEGRITY.tvUniversalSize})</dt>
                  <dd className="apk-hash-line">
                    <code>{RELEASE_INTEGRITY.tvUniversalSha256}</code>
                    <button
                      type="button"
                      className="dl-copy-btn"
                      onClick={() => handleCopyValue('sha256-tv', RELEASE_INTEGRITY.tvUniversalSha256)}
                      aria-label="Copy TV Universal APK SHA-256 checksum"
                    >
                      <i className={copiedField === 'sha256-tv' ? 'ri-check-line' : 'ri-file-copy-line'} aria-hidden="true"></i>
                      <span>{copiedField === 'sha256-tv' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </dd>
                </div>
                <div className="apk-verify-row">
                  <dt>aniwings-tv-v1.4.0-arm64-v8a.apk SHA-256</dt>
                  <dd><code>{RELEASE_INTEGRITY.tvArm64Sha256}</code></dd>
                </div>
                <div className="apk-verify-row">
                  <dt>aniwings-tv-v1.4.0-armeabi-v7a.apk SHA-256</dt>
                  <dd><code>{RELEASE_INTEGRITY.tvArmv7Sha256}</code></dd>
                </div>
                <div className="apk-verify-row">
                  <dt>VirusTotal &amp; Key Exposure Note</dt>
                  <dd>
                    <code>0 / N</code> on VirusTotal means zero detections (clean). Checksums above match
                    GitHub Release assets 1:1 with no signing certificate serials or keys exposed.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
