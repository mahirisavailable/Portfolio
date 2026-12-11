const CF_BASE = 'https://codeforces.com/api';
const CACHE_TTL_MS = 10 * 60 * 1000;
const CF_STATUS_PAGE_SIZE = 5000;
const CF_STATUS_MAX_PAGES = 10;

const inFlightRequests = new Map();

function readCache(key) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.cachedAt !== 'number' || !('data' in parsed)) {
      return null;
    }
    if (Date.now() - parsed.cachedAt > CACHE_TTL_MS) {
      sessionStorage.removeItem(key);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ cachedAt: Date.now(), data }));
  } catch {
    // Ignore storage quota or privacy-mode restrictions
  }
}

async function fetchWithCacheAndDedupe(
  cacheKey,
  { forceRefresh = false, shouldCache = () => true } = {},
  fetcher
) {
  if (!forceRefresh) {
    const cached = readCache(cacheKey);
    if (cached) return cached;

    const existing = inFlightRequests.get(cacheKey);
    if (existing) return existing;
  }

  const promise = (async () => {
    const data = await fetcher();
    if (shouldCache(data)) {
      writeCache(cacheKey, data);
    }
    return data;
  })();

  inFlightRequests.set(cacheKey, promise);
  try {
    return await promise;
  } finally {
    if (inFlightRequests.get(cacheKey) === promise) {
      inFlightRequests.delete(cacheKey);
    }
  }
}

async function fetchJsonWithTimeout(url, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchAllSolvedCount(handle) {
  const solvedSet = new Set();

  for (let page = 0; page < CF_STATUS_MAX_PAGES; page++) {
    const from = page * CF_STATUS_PAGE_SIZE + 1;
    const data = await fetchJsonWithTimeout(
      `${CF_BASE}/user.status?handle=${encodeURIComponent(handle)}&from=${from}&count=${CF_STATUS_PAGE_SIZE}`,
      10000
    );

    if (data?.status !== 'OK' || !Array.isArray(data.result)) {
      return null;
    }

    for (const sub of data.result) {
      if (sub.verdict === 'OK' && sub.problem) {
        const key = `${sub.problem.contestId ?? 'x'}-${sub.problem.index ?? sub.problem.name}`;
        solvedSet.add(key);
      }
    }

    if (data.result.length < CF_STATUS_PAGE_SIZE) {
      break;
    }
  }

  return solvedSet.size;
}

export async function fetchCodeforcesStats(handle, options = {}) {
  const cacheKey = `portfolio_cf_v1_${handle.toLowerCase()}`;

  return fetchWithCacheAndDedupe(
    cacheKey,
    { ...options, shouldCache: (data) => typeof data.solvedCount === 'number' },
    async () => {
    const [infoData, solvedCount, ratingData] = await Promise.all([
      fetchJsonWithTimeout(`${CF_BASE}/user.info?handles=${encodeURIComponent(handle)}`),
      fetchAllSolvedCount(handle).catch(() => null),
      fetchJsonWithTimeout(
        `${CF_BASE}/user.rating?handle=${encodeURIComponent(handle)}`
      ).catch(() => null),
    ]);

    if (infoData?.status !== 'OK' || !Array.isArray(infoData.result) || !infoData.result[0]) {
      throw new Error('Unable to load Codeforces profile');
    }

    const user = infoData.result[0];

    let ratingHistory = [];
    if (ratingData?.status === 'OK' && Array.isArray(ratingData.result)) {
      ratingHistory = ratingData.result.map((entry) => ({
        contestId: entry.contestId,
        contestName: entry.contestName || `Contest #${entry.contestId}`,
        rank: typeof entry.rank === 'number' ? entry.rank : null,
        oldRating: typeof entry.oldRating === 'number' ? entry.oldRating : null,
        newRating: entry.newRating,
        timestamp: entry.ratingUpdateTimeSeconds,
        date: entry.ratingUpdateTimeSeconds
          ? new Date(entry.ratingUpdateTimeSeconds * 1000).toISOString().slice(0, 10)
          : '',
      }));
    }

    return {
      handle: user.handle || handle,
      rating: typeof user.rating === 'number' ? user.rating : null,
      maxRating: typeof user.maxRating === 'number' ? user.maxRating : null,
      rank: user.rank || null,
      maxRank: user.maxRank || null,
      solvedCount,
      ratingHistory,
    };
  });
}

export async function fetchGitHubActivity(username, options = {}) {
  const cacheKey = `portfolio_gh_v1_${username.toLowerCase()}`;

  return fetchWithCacheAndDedupe(cacheKey, options, async () => {
    const [contribRes, userRes] = await Promise.all([
      fetchJsonWithTimeout(
        `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
        7500
      ).catch(() => null),
      fetchJsonWithTimeout(`https://api.github.com/users/${encodeURIComponent(username)}`, 6000).catch(
        () => null
      ),
    ]);

    if (!contribRes || !Array.isArray(contribRes.contributions)) {
      throw new Error('Contribution graph unavailable');
    }

    return {
      contributions: contribRes.contributions,
      totalLastYear:
        typeof contribRes.total?.lastYear === 'number'
          ? contribRes.total.lastYear
          : contribRes.contributions.reduce((sum, d) => sum + (d.count || 0), 0),
      publicRepos: typeof userRes?.public_repos === 'number' ? userRes.public_repos : null,
      followers: typeof userRes?.followers === 'number' ? userRes.followers : null,
    };
  });
}
