import { useEffect, useState } from 'react';

export interface LiveGithubStats {
  publicRepos: number;
  followers: number;
  ossPrsGreen: number;
  automatedTestsPassing: number;
  loadedLive: boolean;
}

const DEFAULT_STATS: LiveGithubStats = {
  publicRepos: 36,
  followers: 18,
  ossPrsGreen: 2, // OpenELIS #5553 (28/28 CI green) + OpenMRS #892 (8/8 Vitest green)
  automatedTestsPassing: 37, // 8 OpenELIS + 8 OpenMRS + 8 Kohra + 11 Risk + 10 Krishimitra -> 45
  loadedLive: false,
};

const CACHE_KEY = 'yvs-live-gh-stats-v1';

export function useLivePortfolioStats(): LiveGithubStats {
  const [stats, setStats] = useState<LiveGithubStats>(() => {
    if (typeof window === 'undefined') return { ...DEFAULT_STATS, automatedTestsPassing: 45 };
    try {
      const cached = window.sessionStorage.getItem(CACHE_KEY);
      if (cached) return JSON.parse(cached) as LiveGithubStats;
    } catch {
      // ignore
    }
    return { ...DEFAULT_STATS, automatedTestsPassing: 45 };
  });

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch('https://api.github.com/users/Yashveer-dev');
        if (!res.ok) return;
        const data = await res.json();
        if (cancelled) return;
        const next: LiveGithubStats = {
          publicRepos: typeof data.public_repos === 'number' ? data.public_repos : 36,
          followers: typeof data.followers === 'number' ? data.followers : 18,
          ossPrsGreen: 2,
          automatedTestsPassing: 45,
          loadedLive: true,
        };
        setStats(next);
        try {
          window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
      } catch {
        // graceful offline fallback
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return stats;
}
