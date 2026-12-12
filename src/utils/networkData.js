export async function fetchGitHubRepos(username) {
  const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return await res.json();
}

export function formatGitHubRepoLines(repos) {
  const lines = [];
  const list = Array.isArray(repos) ? repos : [];

  lines.push({ text: `> Retrieved ${list.length} GitHub repositories`, type: 'info' });
  list.slice(0, 7).forEach((repo, index) => {
    const parts = [
      `${String(index + 1).padStart(2, '0')}. ${repo.name}`,
      repo.language ? `LANG:${repo.language}` : null,
      `★ ${repo.stargazers_count ?? 0}`,
      `⑂ ${repo.forks_count ?? 0}`,
    ].filter(Boolean);

    lines.push({ text: `  ${parts.join('  |  ')}`, type: 'output' });
    if (repo.description) {
      lines.push({ text: `      ↳ ${repo.description}`, type: 'system' });
    }
  });

  return lines;
}

export async function fetchLeetCodeStats(username) {
  const res = await fetch(`/api/leetcode?username=${username}`);
  if (!res.ok) {
    throw new Error(`LeetCode API error: ${res.status}`);
  }

  const json = await res.json();
  const user = json?.data?.matchedUser;
  if (!user) throw new Error('User not found or profile private');

  const stats = user?.submitStats?.acSubmissionNum ?? [];
  const pick = (difficulty) => stats.find((s) => s.difficulty === difficulty);

  return {
    username: user.username,
    ranking: user.profile?.ranking ?? null,
    reputation: user.profile?.reputation ?? null,
    all: pick('All')?.count ?? 0,
    easy: pick('Easy')?.count ?? 0,
    medium: pick('Medium')?.count ?? 0,
    hard: pick('Hard')?.count ?? 0,
  };
}

export function formatLeetCodeLines(stats) {
  return [
    { text: `> Retrieved LeetCode stats for ${stats.username}`, type: 'info' },
    { text: `  TOTAL SOLVED : ${stats.all}`, type: 'output' },
    { text: `  RANKING      : ${stats.ranking != null ? `#${stats.ranking}` : 'N/A'}`, type: 'output' },
    { text: `  EASY         : ${stats.easy}`, type: 'output' },
    { text: `  MEDIUM       : ${stats.medium}`, type: 'output' },
    { text: `  HARD         : ${stats.hard}`, type: 'output' },
    { text: `  REPUTATION   : ${stats.reputation ?? 0}`, type: 'output' },
  ];
}
