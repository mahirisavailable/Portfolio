const CF_BASE = 'https://codeforces.com/api';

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

export async function fetchCodeforcesStats(handle) {
  const [infoData, statusData, ratingData] = await Promise.all([
    fetchJsonWithTimeout(`${CF_BASE}/user.info?handles=${encodeURIComponent(handle)}`),
    fetchJsonWithTimeout(
      `${CF_BASE}/user.status?handle=${encodeURIComponent(handle)}&from=1&count=2000`
    ).catch(() => null),
    fetchJsonWithTimeout(
      `${CF_BASE}/user.rating?handle=${encodeURIComponent(handle)}`
    ).catch(() => null),
  ]);

  if (infoData?.status !== 'OK' || !Array.isArray(infoData.result) || !infoData.result[0]) {
    throw new Error('Unable to load Codeforces profile');
  }

  const user = infoData.result[0];

  let solvedCount = null;
  if (statusData?.status === 'OK' && Array.isArray(statusData.result)) {
    const solvedSet = new Set();
    for (const sub of statusData.result) {
      if (sub.verdict === 'OK' && sub.problem) {
        const key = `${sub.problem.contestId ?? 'x'}-${sub.problem.index ?? sub.problem.name}`;
        solvedSet.add(key);
      }
    }
    solvedCount = solvedSet.size;
  }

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
}

export async function fetchLeetCodeStats(username) {
  // LeetCode blocks direct browser GraphQL requests via CORS.
  // Attempt a public CORS-friendly community endpoint; fall back cleanly if unavailable.
  const endpoints = [
    `https://alfa-leetcode-api.onrender.com/${encodeURIComponent(username)}/solved`,
    `https://leetcode-stats-api.herokuapp.com/${encodeURIComponent(username)}`,
  ];

  for (const url of endpoints) {
    try {
      const data = await fetchJsonWithTimeout(url, 5500);
      if (data && typeof data.totalSolved === 'number') {
        return {
          totalSolved: data.totalSolved,
          easySolved: typeof data.easySolved === 'number' ? data.easySolved : null,
          mediumSolved: typeof data.mediumSolved === 'number' ? data.mediumSolved : null,
          hardSolved: typeof data.hardSolved === 'number' ? data.hardSolved : null,
          ranking: typeof data.ranking === 'number' ? data.ranking : null,
        };
      }
      if (data && typeof data.solvedProblem === 'number') {
        return {
          totalSolved: data.solvedProblem,
          easySolved: typeof data.easySolved === 'number' ? data.easySolved : null,
          mediumSolved: typeof data.mediumSolved === 'number' ? data.mediumSolved : null,
          hardSolved: typeof data.hardSolved === 'number' ? data.hardSolved : null,
          ranking: null,
        };
      }
    } catch {
      // Try next fallback endpoint
    }
  }

  return null;
}

export async function fetchGitHubActivity(username) {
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
}
