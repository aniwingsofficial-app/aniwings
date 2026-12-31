const CACHE_KEY = 'aniwings_download_stats_v4';
const CACHE_TTL_MS = 10 * 60 * 1000;

export const LEGACY_BASE = {
  total: 8954,
  mobile: 8058,
  tv: 869,
  windows: 20,
  linux: 7,
  desktop: 27,
  ios: 0,
};

export const FALLBACK_STATS = {
  total: 10308,
  mobile: 8960,
  tv: 1236,
  windows: 71,
  linux: 16,
  desktop: 87,
  ios: 25,
};

/**
 * Merges download statistics from update.json with baseline guarantees.
 * Optionally queries an explicit public releases endpoint only when configured
 * via `options.liveStatsApiUrl`, avoiding failing 404 requests for private repos.
 */
export async function fetchLiveDownloadStats(initialFallback = FALLBACK_STATS, options = {}) {
  const base = {
    total: Math.max(Number(initialFallback?.total) || 0, FALLBACK_STATS.total),
    mobile: Math.max(Number(initialFallback?.mobile) || 0, FALLBACK_STATS.mobile),
    tv: Math.max(Number(initialFallback?.tv) || 0, FALLBACK_STATS.tv),
    windows: Math.max(Number(initialFallback?.windows) || 0, FALLBACK_STATS.windows),
    linux: Math.max(Number(initialFallback?.linux) || 0, FALLBACK_STATS.linux),
    desktop: Math.max(Number(initialFallback?.desktop) || 0, FALLBACK_STATS.desktop),
    ios: Math.max(Number(initialFallback?.ios) || 0, FALLBACK_STATS.ios),
  };

  const liveStatsApiUrl = options?.liveStatsApiUrl;
  if (!liveStatsApiUrl) {
    return base;
  }

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.timestamp && Date.now() - parsed.timestamp < CACHE_TTL_MS) {
          if (
            parsed.stats &&
            typeof parsed.stats.total === 'number' &&
            parsed.stats.total >= base.total &&
            typeof parsed.stats.ios === 'number' &&
            parsed.stats.ios >= base.ios
          ) {
            return parsed.stats;
          }
        }
      }
    } catch {
      // Ignore localStorage read errors
    }
  }

  try {
    const res = await fetch(liveStatsApiUrl);
    if (!res.ok) {
      return base;
    }
    const releases = await res.json();
    if (!Array.isArray(releases)) {
      return base;
    }

    let liveTotal = 0;
    let liveMobile = 0;
    let liveTv = 0;
    let liveWindows = 0;
    let liveLinux = 0;
    let liveDesktop = 0;
    let liveIos = 0;

    releases.forEach((rel) => {
      const releaseTag = (rel.tag_name || '').toLowerCase();
      (rel.assets || []).forEach((asset) => {
        const count = Number(asset.download_count) || 0;
        const name = (asset.name || '').toLowerCase();

        if (!name.match(/\.(apk|ipa|exe|zip|appimage|deb|rpm|tar\.gz)$/)) {
          return;
        }

        liveTotal += count;
        if (name.includes('tv') || releaseTag.includes('tv')) {
          liveTv += count;
        } else if (name.includes('ios') || name.endsWith('.ipa') || releaseTag.includes('ios')) {
          liveIos += count;
        } else if (name.includes('windows') || name.endsWith('.exe') || releaseTag.includes('windows')) {
          liveWindows += count;
          liveDesktop += count;
        } else if (
          name.includes('linux') ||
          name.endsWith('.appimage') ||
          name.endsWith('.deb') ||
          name.endsWith('.rpm') ||
          releaseTag.includes('linux')
        ) {
          liveLinux += count;
          liveDesktop += count;
        } else if (name.includes('desktop') || name.endsWith('.zip') || releaseTag.includes('desktop')) {
          liveDesktop += count;
          liveWindows += count;
        } else {
          liveMobile += count;
        }
      });
    });

    const stats = {
      total: Math.max(LEGACY_BASE.total + liveTotal, base.total),
      mobile: Math.max(LEGACY_BASE.mobile + liveMobile, base.mobile),
      tv: Math.max(LEGACY_BASE.tv + liveTv, base.tv),
      windows: Math.max(LEGACY_BASE.windows + liveWindows, base.windows),
      linux: Math.max(LEGACY_BASE.linux + liveLinux, base.linux),
      desktop: Math.max(LEGACY_BASE.desktop + liveDesktop, base.desktop),
      ios: Math.max(LEGACY_BASE.ios + liveIos, base.ios),
    };

    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), stats }));
      } catch {
        // Ignore localStorage quota errors
      }
    }

    return stats;
  } catch {
    return base;
  }
}
