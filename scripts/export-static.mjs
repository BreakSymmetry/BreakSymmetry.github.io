import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';

const projectDir = process.cwd();
const outputDir = path.join(projectDir, process.env.STATIC_EXPORT_DIR ?? 'static-export');
const port = process.env.STATIC_EXPORT_PORT ?? '4173';
const origin = `http://127.0.0.1:${port}`;
const siteVariant = process.env.NEXT_PUBLIC_SITE_VARIANT === 'online' ? 'online' : 'net';
const journalSlugs = [
  'state-before-score',
  'structures-are-ensembles',
  'evidence-prediction-experiment',
  'agent-runtime-for-game-ai',
  'surprisal-as-damage',
  'space-as-a-game-operator',
  'abbystar-five-years-later',
  'pixel-icons-as-a-system',
];
const routes = ['/', '/games', '/medicine-ai', '/gameinfo', '/journal', ...journalSlugs.map((slug) => `/journal/${slug}`)];

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp(path.join(projectDir, 'dist/client'), outputDir, { recursive: true });
// Vinext renders the App Router icon link, but omits that file from dist/client.
await cp(path.join(projectDir, 'app/icon.jpeg'), path.join(outputDir, 'icon.jpeg'));
if (siteVariant === 'net') {
  // Domestic game agreements and filing-linked documents must never be
  // published as part of the international site.
  await rm(path.join(outputDir, 'static'), { recursive: true, force: true });
}

// The bilingual project pages are plain HTML, outside the app router.
// Use the export target (not the visitor's language) to select footer links.
const projectLegal = siteVariant === 'online' ? `
  <nav class="wrap row" aria-label="备案与协议" lang="zh-CN" style="padding-bottom:32px;font-size:13px">
    <a href="/static/agreement.html" target="_blank" rel="noreferrer">游戏许可及服务协议</a>
    <a href="/static/privacy.html" target="_blank" rel="noreferrer">游戏隐私保护指引</a>
    <a href="https://beian.mps.gov.cn/#/query/webSearch?code=51015602001170" target="_blank" rel="noreferrer">川公网安备51015602001170</a>
    <a href="https://beian.miit.gov.cn/" target="_blank" rel="noreferrer">蜀ICP备2024112178号</a>
  </nav>` : '';

const projectOrigin = siteVariant === 'online'
  ? 'https://www.breaksymmetry.online/abbystar3d/'
  : 'https://breaksymmetry.net/abbystar3d/';

for (const name of ['index.html', 'en.html', 'journal.html']) {
  const page = path.join(outputDir, 'abbystar3d', name);
  const html = await readFile(page, 'utf8');
  const marker = '<!-- site-legal -->';
  if (!html.includes(marker)) throw new Error(`Missing legal footer marker in ${name}`);
  const isEnglish = name === 'en.html';
  const isJournal = name === 'journal.html';
  const url = name === 'index.html' ? projectOrigin : projectOrigin + name;
  const legal = isJournal ? projectLegal.replace('class="wrap row"', 'class="w links"') : projectLegal;
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1].replaceAll('"', '&quot;');
  if (!title || !html.includes('</head>')) throw new Error(`Missing title or head in ${name}`);
  const pageDescription = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  if (isJournal && !pageDescription) throw new Error('Missing development journal description');
  const description = pageDescription ?? (isEnglish
    ? 'Explore the world of Abby Star through a 3D game in development and a music video in progress, from the steelworks to the house under the flame tree.'
    : '从钢铁城到凤凰树下的家，看看打破对称如何把同一座山城做成《艾比之星》3D 重制版和音乐短片。游戏与影像均在制作中。');
  const image = isJournal ? 'house.webp' : 'home.webp';
  const imageAlt = isJournal ? '《艾比之星》临水住宅的圆窗' : isEnglish ? 'A house beneath the flame tree in Abby Star' : '《艾比之星》凤凰树下的家';
  const alternateLanguages = isJournal ? '' : `
    <link rel="alternate" hreflang="zh-CN" href="${projectOrigin}">
    <link rel="alternate" hreflang="en" href="${projectOrigin}en.html">`;
  const sharing = `
    <link rel="canonical" href="${url}">${alternateLanguages}
    ${pageDescription ? '' : `<meta name="description" content="${description}">`}
    <meta property="og:type" content="${isJournal ? 'article' : 'website'}">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${projectOrigin}${image}">
    <meta property="og:image:alt" content="${imageAlt}">
    <meta name="twitter:card" content="summary_large_image">
  `;
  await writeFile(page, html.replace(marker, legal).replace('</head>', sharing + '</head>'));
}

const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const server = spawn(npmCommand, ['run', 'start'], {
  cwd: projectDir,
  env: { ...process.env, PORT: port },
  stdio: ['ignore', 'inherit', 'inherit'],
});

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (server.exitCode !== null) {
      throw new Error(`Production server exited with code ${server.exitCode}`);
    }
    try {
      const response = await fetch(origin);
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }
    await delay(500);
  }
  throw new Error('Timed out waiting for the production server');
}

async function fetchText(route) {
  const response = await fetch(`${origin}${route}`);
  if (!response.ok) {
    throw new Error(`Failed to render ${route}: HTTP ${response.status}`);
  }
  return response.text();
}

try {
  await waitForServer();

  for (const route of routes) {
    const html = await fetchText(route);
    const relativeDir = route === '/' ? '' : route.slice(1);
    const targetDir = path.join(outputDir, relativeDir);
    await mkdir(targetDir, { recursive: true });
    await writeFile(path.join(targetDir, 'index.html'), html);
  }

  const aasa = await fetchText('/.well-known/apple-app-site-association');
  const wellKnownDir = path.join(outputDir, '.well-known');
  await mkdir(wellKnownDir, { recursive: true });
  await writeFile(path.join(wellKnownDir, 'apple-app-site-association'), aasa);

  const home = await fetchText('/');
  await writeFile(path.join(outputDir, '404.html'), home);
  await writeFile(path.join(outputDir, '.nojekyll'), '');
  if (siteVariant === 'net') {
    await writeFile(path.join(outputDir, 'CNAME'), 'breaksymmetry.net\n');
  }
} finally {
  server.kill('SIGTERM');
  await Promise.race([
    new Promise((resolve) => server.once('exit', resolve)),
    delay(5000),
  ]);
}

console.log(`Static site exported to ${outputDir}`);
