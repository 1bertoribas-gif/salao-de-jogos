import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { runInNewContext } from 'node:vm';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');
const PORTAL_BACK_TAG = '<script src="../../portal-back.js" defer></script>';

const STATIC_FILES = [
  'index.html',
  'styles.css',
  'app.js',
  'games.js',
  'portal-back.js',
  'favicon.svg'
];

function injectPortalBack(html, label) {
  if (html.includes('portal-back.js')) return html;
  const idx = html.toLowerCase().lastIndexOf('</body>');
  if (idx < 0) {
    throw new Error(`Tag </body> nao encontrada em ${label}`);
  }
  return `${html.slice(0, idx)}  ${PORTAL_BACK_TAG}\n${html.slice(idx)}`;
}

function loadCatalog() {
  const gamesCode = readFileSync(join(ROOT, 'games.js'), 'utf8');
  const sandbox = {};
  sandbox.window = sandbox;
  runInNewContext(gamesCode, sandbox, { filename: 'games.js' });
  const list = Array.isArray(sandbox.GAMES_CATALOG) ? sandbox.GAMES_CATALOG : [];
  const bySlug = new Map();
  for (const item of list) {
    if (item && item.slug) {
      bySlug.set(item.slug, item);
    }
  }
  return bySlug;
}

function discoverSlugs(catalogBySlug) {
  const slugs = new Set(catalogBySlug.keys());
  const jogosDir = join(ROOT, 'jogos');
  if (existsSync(jogosDir)) {
    for (const entry of readdirSync(jogosDir, { withFileTypes: true })) {
      if (entry.isDirectory() && existsSync(join(jogosDir, entry.name, 'index.html'))) {
        slugs.add(entry.name);
      }
    }
  }
  return Array.from(slugs);
}

async function main() {
  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(DIST, { recursive: true });

  for (const file of STATIC_FILES) {
    const src = join(ROOT, file);
    if (!existsSync(src)) {
      throw new Error(`Arquivo obrigatorio ausente: ${file}`);
    }
    const dest = join(DIST, file);
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(src, dest);
  }

  const catalogBySlug = loadCatalog();
  const slugs = discoverSlugs(catalogBySlug);

  for (const slug of slugs) {
    const localDir = join(ROOT, 'jogos', slug);
    const localGame = join(localDir, 'index.html');
    const outDir = join(DIST, 'jogos', slug);
    const outFile = join(outDir, 'index.html');
    mkdirSync(outDir, { recursive: true });

    let html;
    if (existsSync(localGame)) {
      cpSync(localDir, outDir, { recursive: true });
      html = readFileSync(localGame, 'utf8');
      console.log(`[local] ${slug}`);
    } else {
      const meta = catalogBySlug.get(slug);
      const remoteUrl = meta && meta.sourceUrl;
      if (!remoteUrl) {
        throw new Error(`Jogo "${slug}" sem pasta local e sem sourceUrl em games.js`);
      }
      const res = await fetch(remoteUrl);
      if (!res.ok) {
        throw new Error(`Falha ao baixar ${slug} (${remoteUrl}): HTTP ${res.status}`);
      }
      html = await res.text();
      console.log(`[fetch] ${slug} <- ${remoteUrl}`);
    }

    const finalHtml = injectPortalBack(html, slug);
    writeFileSync(outFile, finalHtml, 'utf8');
  }

  console.log(`Build concluido em dist/ com ${slugs.length} jogos.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
