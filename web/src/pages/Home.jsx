import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchLiveDownloadStats, FALLBACK_STATS } from '../utils/githubStats';
import HeroShowcase from '../components/HeroShowcase';
import PlayerCinemaSection from '../components/PlayerCinemaSection';
import FeaturesMatrix from '../components/FeaturesMatrix';
import DownloadHub from '../components/DownloadHub';

export default function Home({ updateData }) {
  const initialStats = updateData?.downloadStats || FALLBACK_STATS;
  const [downloadStats, setDownloadStats] = useState(initialStats);
  const [highlightedPlatform, setHighlightedPlatform] = useState(null);
  const location = useLocation();

  useEffect(() => {
    let isMounted = true;
    fetchLiveDownloadStats(updateData?.downloadStats, {
      liveStatsApiUrl: updateData?.liveStatsApiUrl,
    }).then((stats) => {
      if (isMounted && stats) {
        setDownloadStats(stats);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [updateData?.downloadStats, updateData?.liveStatsApiUrl]);

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (!targetId) return;
    const timer = setTimeout(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
    return () => clearTimeout(timer);
  }, [location.state]);

  const androidVersion = updateData?.version || '1.4.1';
  const tvVersion = updateData?.tv?.version || '1.3.6';
  const desktopVersion = updateData?.windows?.version || updateData?.desktop?.version || '1.3.2';

  return (
    <main className="home-main">
      <HeroShowcase
        androidVersion={androidVersion}
        tvVersion={tvVersion}
        desktopVersion={desktopVersion}
        totalDownloads={downloadStats.total}
        onSelectPlatformJump={setHighlightedPlatform}
      />

      <PlayerCinemaSection
        version={androidVersion}
        tvVersion={tvVersion}
        desktopVersion={desktopVersion}
      />

      <FeaturesMatrix version={androidVersion} />

      <DownloadHub
        updateData={updateData}
        downloadStats={downloadStats}
        highlightedPlatform={highlightedPlatform}
      />
    </main>
  );
}
