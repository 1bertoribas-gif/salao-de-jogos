import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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

const REMOTE_GAMES = {
  '7-wonders-duel': 'https://7wondersduel.vercel.app/',
  'azul-multiplayer': 'https://azulonline.netlify.app/',
  'bang-web': 'https://bang-bice.vercel.app/',
  'castelos-borgonha': 'https://castlesofburgundy.netlify.app/',
  'hive-multiplayer': 'https://hive-delta-teal.vercel.app/',
  'kelp-tubarao-vs-polvo': 'https://kelp-orpin.vercel.app/',
  'jaipur-online': 'https://jaipuronline.netlify.app/',
  'dixit-online': 'https://dixitonline.netlify.app/',
  'citadels': 'citadels-online.vercel.app',
   'truco': 'https://truco-raiz-online.vercel.app/',
  'brass': 'https://brass-online-birmingham.vercel.app/',
  'noir': 'https://noir-district-online.vercel.app/'  
};

function injectPortalBack(html, label) {
  if (html.includes('portal-back.js')) return html;
  const idx = html.toLowerCase().lastIndexOf('</body>');
  if (idx < 0) {
    throw new Error(`Tag </body> nao encontrada em ${label}`);
  }
  return `${html.slice(0, idx)}  ${PORTAL_BACK_TAG}\n${html.slice(idx)}`;
}

function discoverSlugs() {
  const slugs = new Set(Object.keys(REMOTE_GAMES));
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

  const slugs = discoverSlugs();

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
      const remoteUrl = REMOTE_GAMES[slug];
      if (!remoteUrl) {
        throw new Error(`Jogo sem pasta local e sem URL remota: ${slug}`);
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
