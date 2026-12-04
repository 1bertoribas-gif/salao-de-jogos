import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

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

const GAMES = [
  { slug: '7-wonders-duel', url: 'https://7wondersduel.vercel.app/' },
  { slug: 'azul-multiplayer', url: 'https://azulonline.netlify.app/' },
  { slug: 'bang-web', url: 'https://bang-bice.vercel.app/' },
  { slug: 'castelos-borgonha', url: 'https://castlesofburgundy.netlify.app/' },
  { slug: 'hive-multiplayer', url: 'https://hive-delta-teal.vercel.app/' },
  { slug: 'kelp-tubarao-vs-polvo', url: 'https://kelp-orpin.vercel.app/' },
  { slug: 'jaipur-online', url: 'https://jaipuronline.netlify.app/' },
  { slug: 'dixit-online', url: 'https://dixitonline.netlify.app/' },
  { slug: 'citadels', url: 'https://citadels-sigma.vercel.app/' }
];

function injectPortalBack(html, label) {
  if (html.includes('portal-back.js')) return html;
  const idx = html.toLowerCase().lastIndexOf('</body>');
  if (idx < 0) {
    throw new Error(`Tag </body> nao encontrada em ${label}`);
  }
  return `${html.slice(0, idx)}  ${PORTAL_BACK_TAG}\n${html.slice(idx)}`;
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

  for (const game of GAMES) {
    const localGame = join(ROOT, 'jogos', game.slug, 'index.html');
    const outDir = join(DIST, 'jogos', game.slug);
    const outFile = join(outDir, 'index.html');
    mkdirSync(outDir, { recursive: true });

    let html;
    if (existsSync(localGame)) {
      html = readFileSync(localGame, 'utf8');
      console.log(`[local] ${game.slug}`);
    } else {
      const res = await fetch(game.url);
      if (!res.ok) {
        throw new Error(`Falha ao baixar ${game.slug} (${game.url}): HTTP ${res.status}`);
      }
      html = await res.text();
      console.log(`[fetch] ${game.slug} <- ${game.url}`);
    }

    const finalHtml = injectPortalBack(html, game.slug);
    writeFileSync(outFile, finalHtml, 'utf8');
  }

  console.log(`Build concluido em dist/ com ${GAMES.length} jogos.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
