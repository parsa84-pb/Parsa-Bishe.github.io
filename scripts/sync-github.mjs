import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'github-snapshot.json');

const USERNAME = process.env.GITHUB_USERNAME || 'parsa84-pb';
const TOKEN = process.env.GITHUB_TOKEN || '';

const EXCLUDED_REPOS = new Set([USERNAME]);
const EXCLUDED_LANGUAGES = new Set(['Jupyter Notebook', 'Rich Text Format']);
const FEATURED_SLUG_MAP = {
  'Fashion-MNIST-MLP_ResNet-Evolution': 'fashion-mnist-resnet',
  'multimodal-ai-classifier': 'multimodal-ai-classifier',
  'ieee754-fpu-vhdl': 'ieee754-fpu-vhdl',
  'BBCsports-text-rnn-classifier': 'bbcsport-rnn-classifier',
};

function headers() {
  const h = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'parsa-bishe-portfolio-sync',
  };
  if (TOKEN) {
    h.Authorization = `Bearer ${TOKEN}`;
  }
  return h;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: headers() });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`GitHub API ${res.status} for ${url}: ${body.slice(0, 200)}`);
  }
  return res.json();
}

async function main() {
  console.log(`Syncing GitHub data for @${USERNAME}...`);

  const user = await fetchJson(`https://api.github.com/users/${USERNAME}`);
  const rawRepos = await fetchJson(
    `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated&type=owner`
  );

  const visibleRepos = rawRepos.filter((r) => !r.private && !EXCLUDED_REPOS.has(r.name));

  // Aggregate language bytes across non-fork repositories
  const langBytes = {};
  for (const repo of visibleRepos) {
    if (repo.fork) continue;
    try {
      const langs = await fetchJson(repo.languages_url);
      for (const [lang, bytes] of Object.entries(langs)) {
        if (EXCLUDED_LANGUAGES.has(lang)) continue;
        langBytes[lang] = (langBytes[lang] || 0) + bytes;
      }
    } catch (err) {
      console.warn(`Skipping language fetch for ${repo.name}: ${err.message}`);
    }
  }

  const totalBytes = Object.values(langBytes).reduce((a, b) => a + b, 0);
  const languages = Object.entries(langBytes)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, bytes]) => ({
      name,
      bytes,
      percent: totalBytes > 0 ? Number(((bytes / totalBytes) * 100).toFixed(1)) : 0,
    }));

  const totalStars = rawRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const memberSince = user.created_at ? new Date(user.created_at).getUTCFullYear() : 2019;

  const repos = visibleRepos.map((r) => ({
    name: r.name,
    description: r.description || '',
    htmlUrl: r.html_url,
    homepage: r.homepage || '',
    language: r.language || 'Other',
    topics: Array.isArray(r.topics) ? r.topics : [],
    stars: r.stargazers_count || 0,
    forks: r.forks_count || 0,
    fork: Boolean(r.fork),
    updatedAt: r.pushed_at || r.updated_at,
    createdAt: r.created_at,
    featuredSlug: FEATURED_SLUG_MAP[r.name] || null,
  }));

  const snapshot = {
    syncedAt: new Date().toISOString(),
    username: user.login,
    name: user.name || 'Parsa Bishe',
    avatarUrl: user.avatar_url,
    profileUrl: user.html_url,
    stats: {
      publicRepos: user.public_repos ?? rawRepos.length,
      listedRepos: repos.length,
      totalStars,
      followers: user.followers ?? 0,
      memberSince,
    },
    languages,
    repos,
  };

  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
  console.log(
    `Synced ${repos.length} repos (${totalStars} stars, ${languages.length} languages) -> ${path.relative(ROOT, OUT_FILE)}`
  );
}

main().catch(async (err) => {
  console.error(err.message || err);
  if (!TOKEN && !process.env.CI) {
    try {
      await fs.access(OUT_FILE);
      console.warn('Unauthenticated rate limit hit locally; keeping existing github-snapshot.json.');
      process.exit(0);
    } catch {}
  }
  process.exit(1);
});
