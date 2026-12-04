/**
 * Catálogo do Portal de Jogos (Fonte Única da Verdade).
 *
 * COMO ADICIONAR OU ATUALIZAR UM JOGO:
 * 1. Coloque a pasta do jogo em ./jogos/<slug-do-jogo>/index.html
 *    (ou informe a URL em `sourceUrl` se estiver hospedado fora).
 * 2. Adicione/edite o objeto correspondente em window.GAMES_CATALOG abaixo.
 * 3. Dê duplo clique em `publicar.bat` para publicar tudo no GitHub + Vercel.
 */
window.GAMES_CATALOG = [
  {
    slug: '7-wonders-duel',
    title: '7 Wonders Duel',
    subtitle: 'Civilização & Maravilhas',
    category: 'Estratégia & Draft',
    playersLabel: '2 jogadores (1v1)',
    minPlayers: 2,
    maxPlayers: 2,
    durationLabel: '20–30 min',
    durationMinutes: 25,
    isDuel: true,
    hasBots: true,
    modes: ['Online P2P', 'vs IA (Bot)'],
    accent: '#d4af37',
    accentSoft: 'rgba(212, 175, 55, 0.22)',
    bgTint: '#0d1118',
    featuredOrder: 1,
    path: './jogos/7-wonders-duel/index.html',
    sourceUrl: 'https://7wondersduel.vercel.app/',
    description:
      'Construa maravilhas, domine a ciência ou avance no poderio militar neste duelo clássico de cartas em três eras.',
    highlights: [
      'Draft aberto e oculto em pirâmide ao longo de 3 eras',
      'Três condições de vitória: Militar, Científica ou Pontos',
      'Partidas online via WebRTC P2P ou contra Bot estratégico'
    ]
  },
  {
    slug: 'azul-multiplayer',
    title: 'AZUL — Palácio de Évora',
    subtitle: 'Mosaico de Azulejos',
    category: 'Padrões & Draft',
    playersLabel: '2 a 4 jogadores',
    minPlayers: 2,
    maxPlayers: 4,
    durationLabel: '25–40 min',
    durationMinutes: 30,
    isDuel: false,
    hasBots: true,
    modes: ['Online P2P', 'Bots (IA)'],
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.22)',
    bgTint: '#0b192c',
    featuredOrder: 2,
    path: './jogos/azul-multiplayer/index.html',
    sourceUrl: 'https://azulonline.netlify.app/',
    description:
      'Selecione azulejos das fábricas com precisão e decore as paredes do Palácio de Évora sem desperdiçar peças.',
    highlights: [
      'Planejamento tático de fileiras e bônus de parede completa',
      'Suporte de 2 a 4 jogadores em salas privadas com link de convite',
      'Preencha vagas com Bots inteligentes quando quiser jogar rápido'
    ]
  },
  {
    slug: 'bang-web',
    title: 'BANG! Velho Oeste',
    subtitle: 'Duelo de Papéis Ocultos',
    category: 'Papéis Ocultos & Cartas',
    playersLabel: '2 a 7 jogadores',
    minPlayers: 2,
    maxPlayers: 7,
    durationLabel: '20–35 min',
    durationMinutes: 28,
    isDuel: false,
    hasBots: true,
    modes: ['Online P2P', 'Bots (IA)'],
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.24)',
    bgTint: '#1c1008',
    featuredOrder: 3,
    path: './jogos/bang-web/index.html',
    sourceUrl: 'https://bang-bice.vercel.app/',
    description:
      'Xerife, Foras-da-Lei e Renegado em tiroteios táticos no Velho Oeste com habilidades únicas e blefe constante.',
    highlights: [
      'Identidades secretas, alianças incertas e reviravoltas',
      'Mesa para até 7 jogadores online com personagens clássicos',
      'Inclui Bots para simular mesas cheias a qualquer hora'
    ]
  },
  {
    slug: 'castelos-borgonha',
    title: 'Castelos da Borgonha',
    subtitle: 'Eurogame de Dados & Feudos',
    category: 'Eurogame & Alocação',
    playersLabel: '2 a 4 jogadores',
    minPlayers: 2,
    maxPlayers: 4,
    durationLabel: '35–50 min',
    durationMinutes: 42,
    isDuel: false,
    hasBots: true,
    modes: ['Online P2P', 'Bots (IA)'],
    accent: '#d9a93a',
    accentSoft: 'rgba(217, 169, 58, 0.22)',
    bgTint: '#2a1b10',
    featuredOrder: 4,
    path: './jogos/castelos-borgonha/index.html',
    sourceUrl: 'https://castlesofburgundy.netlify.app/',
    description:
      'Expanda seu principado medieval alocando dados para adquirir hexágonos de castelos, minas, navios e construções.',
    highlights: [
      'Combos de cadeia entre construções, pastos, navios e conhecimento',
      'Tabuleiro hexagonal detalhado para 2 a 4 jogadores',
      'Opções de sala online P2P ou partida com Bots'
    ]
  },
  {
    slug: 'hive-multiplayer',
    title: 'Hive Online',
    subtitle: 'Duelo Tático Abstrato',
    category: 'Estratégia Abstrata',
    playersLabel: '2 jogadores (1v1)',
    minPlayers: 2,
    maxPlayers: 2,
    durationLabel: '10–20 min',
    durationMinutes: 15,
    isDuel: true,
    hasBots: false,
    modes: ['Online P2P'],
    accent: '#fbbf24',
    accentSoft: 'rgba(251, 191, 36, 0.22)',
    bgTint: '#0f141c',
    featuredOrder: 5,
    path: './jogos/hive-multiplayer/index.html',
    sourceUrl: 'https://hive-delta-teal.vercel.app/',
    description:
      'Estratégia pura sem tabuleiro: mova insetos com regras únicas pela colmeia para cercar a Abelha Rainha adversária.',
    highlights: [
      'Peças hexagonais em marfim e obsidiana com movimentos exclusivos',
      'Regra da colmeia única — cada jogada muda o mapa vivo',
      'Duelo rápido 1v1 em tempo real via link direto P2P'
    ]
  },
  {
    slug: 'kelp-tubarao-vs-polvo',
    title: 'Kelp: Tubarão vs Polvo',
    subtitle: 'Duelo Assimétrico Submarino',
    category: 'Assimétrico & Deckbuilding',
    playersLabel: '2 jogadores (1v1)',
    minPlayers: 2,
    maxPlayers: 2,
    durationLabel: '25–40 min',
    durationMinutes: 32,
    isDuel: true,
    hasBots: false,
    modes: ['Online P2P'],
    accent: '#14b8a6',
    accentSoft: 'rgba(20, 184, 166, 0.24)',
    bgTint: '#04131c',
    featuredOrder: 6,
    path: './jogos/kelp-tubarao-vs-polvo/index.html',
    sourceUrl: 'https://kelp-orpin.vercel.app/',
    description:
      'Um jogo de gato e rato nas profundezas: o Tubarão caça com dados e bag-building enquanto o Polvo se camufla com deckbuilding.',
    highlights: [
      'Assimetria completa: cada lado joga com mecânicas próprias',
      'Blefe, conchas ocultas e perseguição pela floresta de algas',
      'Partidas 1v1 online sem necessidade de cadastro'
    ]
  },
  {
    slug: 'jaipur-online',
    title: 'Jaipur — Bazar Real',
    subtitle: 'Comércio de Especiarias',
    category: 'Comércio & Coleção',
    playersLabel: '2 jogadores (1v1)',
    minPlayers: 2,
    maxPlayers: 2,
    durationLabel: '15–25 min',
    durationMinutes: 20,
    isDuel: true,
    hasBots: true,
    modes: ['Online P2P', 'vs IA (Bot)'],
    accent: '#ec4899',
    accentSoft: 'rgba(236, 72, 153, 0.22)',
    bgTint: '#240b1c',
    featuredOrder: 7,
    path: './jogos/jaipur-online/index.html',
    sourceUrl: 'https://jaipuronline.netlify.app/',
    description:
      'Dispute o título de Mercador Real comprando especiarias, trocando mercadorias no bazar e liderando sua caravana de camelos.',
    highlights: [
      'Trocas rápidas entre mão, mercado central e caravana de camelos',
      'Selos de excelência disputados em melhor de 3 rodadas',
      'Partidas online via WebRTC P2P ou contra Bot estratégico'
    ]
  },
  {
    slug: 'dixit-online',
    title: 'DIXIT — Fábula Onírica',
    subtitle: 'Narração & Imaginação',
    category: 'Criatividade & Narração',
    playersLabel: '3 a 8 jogadores',
    minPlayers: 3,
    maxPlayers: 8,
    durationLabel: '20–35 min',
    durationMinutes: 28,
    isDuel: false,
    hasBots: false,
    modes: ['Online P2P'],
    accent: '#c084fc',
    accentSoft: 'rgba(192, 132, 252, 0.24)',
    bgTint: '#0f0c1d',
    featuredOrder: 8,
    path: './jogos/dixit-online/index.html',
    sourceUrl: 'https://dixitonline.netlify.app/',
    description:
      'Crie pistas poéticas na medida certa e desvende qual carta ilustrada pertence ao narrador neste clássico de imaginação.',
    highlights: [
      'Pistas criativas na dose certa: nem óbvias demais, nem impossíveis',
      'Mesa festiva para 3 a 8 jogadores em tempo real',
      'Salas privadas online P2P sem necessidade de cadastro'
    ]
  },
  {
    slug: 'citadels',
    title: 'Citadels — Cidadelas',
    subtitle: 'Intrigas & Distritos Medievais',
    category: 'Blefe & Construção',
    playersLabel: '2 a 7 jogadores',
    minPlayers: 2,
    maxPlayers: 7,
    durationLabel: '30–45 min',
    durationMinutes: 38,
    isDuel: false,
    hasBots: false,
    modes: ['Online P2P'],
    accent: '#60a5fa',
    accentSoft: 'rgba(96, 165, 250, 0.24)',
    bgTint: '#0c1629',
    featuredOrder: 9,
    path: './jogos/citadels/index.html',
    sourceUrl: 'https://1bertoribas-gif.github.io/citadels/',
    description:
      'Escolha personagens em segredo, use poderes de assassino, ladrão ou arquiteto e construa a cidade medieval mais próspera.',
    highlights: [
      'Draft secreto de personagens com habilidades táticas a cada rodada',
      'Construção de distritos nobres, religiosos, comerciais e militares',
      'Mesa para 2 a 7 jogadores online P2P sem cadastro'
    ]
  },
  {
    slug: 'truco',
    title: 'Truco Raiz',
    subtitle: 'Baralho & Duplas (1v1 / 2v2)',
    category: 'Cartas & Blefe',
    playersLabel: '2 ou 4 jogadores',
    minPlayers: 2,
    maxPlayers: 4,
    durationLabel: '10–20 min',
    durationMinutes: 15,
    isDuel: true,
    hasBots: true,
    modes: ['Online P2P', 'Bots (IA)'],
    accent: '#ef4444',
    accentSoft: 'rgba(239, 68, 68, 0.24)',
    bgTint: '#0d1f16',
    featuredOrder: 10,
    path: './jogos/truco/index.html',
    sourceUrl: 'https://truco-raiz-online.vercel.app/',
    description:
      'Jogue Truco 1v1 ou em duplas 2v2: grite truco, controle a manilha e vença no blefe contra amigos ou Bots.',
    highlights: [
      'Modos 1v1 e em duplas 2v2 direto no navegador ou celular',
      'Partidas rápidas de baralho com manilha, seis, nove e doze',
      'Salas privadas Online P2P ou partidas instantâneas contra Bots'
    ]
  },
  {
    slug: 'brass',
    title: 'Brass: Birmingham',
    subtitle: 'Revolução Industrial & Rotas',
    category: 'Eurogame & Economia',
    playersLabel: '2 a 4 jogadores',
    minPlayers: 2,
    maxPlayers: 4,
    durationLabel: '45–75 min',
    durationMinutes: 60,
    isDuel: false,
    hasBots: true,
    modes: ['Online P2P', 'Bots (IA)'],
    accent: '#d4a24c',
    accentSoft: 'rgba(212, 162, 76, 0.24)',
    bgTint: '#12100e',
    featuredOrder: 11,
    path: './jogos/brass/index.html',
    sourceUrl: 'https://brass-kappa.vercel.app/',
    description:
      'Construa canais, ferrovias, minas de carvão, fundições e cervejarias em Birmingham nas eras dos Canais e Ferrovias.',
    highlights: [
      'Duas eras completas: Era dos Canais e Era das Ferrovias',
      'Mercado dinâmico de carvão, ferro e cerveja conectado por rotas',
      'Partidas de 2 a 4 jogadores via Online P2P ou contra Bots (IA)'
    ]
  },
  {
    slug: 'noir',
    title: 'District Noir',
    subtitle: 'Duelo no Submundo',
    category: 'Duelo & Blefe',
    playersLabel: '2 jogadores (1v1)',
    minPlayers: 2,
    maxPlayers: 2,
    isDuel: true,
    hasBots: true,
    modes: ['Online P2P', 'vs IA (Bot)'],
    accent: '#e5a93c',
    accentSoft: 'rgba(229, 169, 60, 0.24)',
    bgTint: '#0b0d13',
    featuredOrder: 12,
    path: './jogos/noir/index.html',
    sourceUrl: 'https://noir-navy-nu.vercel.app/',
    description:
      'Dispute o controle da cidade em um duelo tenso de cartas, blefes e alianças arriscadas no submundo noir.',
    highlights: [
      'Duelo 1v1 ágil de coleta de cartas e vitória instantânea pelas 3 cidades',
      'Decisões tensas de blefe na fila central a cada turno',
      'Jogue online via link P2P ou contra Bot estratégico'
    ]
  }
];

const GAME_ART_MAP = {
  '7-wonders-duel': () => `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="w7-bg" x1="0" y1="0" x2="400" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#171f2e"/>
          <stop offset="1" stop-color="#0b0f17"/>
        </linearGradient>
        <radialGradient id="w7-sun" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(200 72) rotate(90) scale(76 110)">
          <stop stop-color="#f4d675" stop-opacity="0.48"/>
          <stop offset="1" stop-color="#d4af37" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="180" fill="url(#w7-bg)"/>
      <rect width="400" height="180" fill="url(#w7-sun)"/>
      <circle cx="200" cy="68" r="34" fill="#d4af37" fill-opacity="0.16" stroke="#f4d675" stroke-opacity="0.65" stroke-width="1.5"/>
      <path d="M126 146H274" stroke="#d4af37" stroke-opacity="0.6" stroke-width="2"/>
      <path d="M138 146V90M162 146V90M238 146V90M262 146V90" stroke="#f3efe6" stroke-opacity="0.5" stroke-width="5" stroke-linecap="round"/>
      <path d="M130 90L200 44L270 90H130Z" fill="#1f2838" stroke="#f4d675" stroke-width="2"/>
      <rect x="176" y="96" width="48" height="50" rx="4" fill="#1e66b3" fill-opacity="0.28" stroke="#d4af37" stroke-opacity="0.5"/>
      <path d="M192 126L200 108L208 126H192Z" fill="#f4d675"/>
      <rect x="54" y="54" width="38" height="56" rx="5" transform="rotate(-12 54 54)" fill="#1f2838" stroke="#d4af37" stroke-opacity="0.55" stroke-width="1.5"/>
      <rect x="308" y="48" width="38" height="56" rx="5" transform="rotate(11 308 48)" fill="#1f2838" stroke="#b8292f" stroke-opacity="0.7" stroke-width="1.5"/>
      <circle cx="327" cy="75" r="7" fill="#b8292f" fill-opacity="0.65"/>
      <circle cx="72" cy="82" r="7" fill="#1f8a52" fill-opacity="0.7"/>
    </svg>`,

  'azul-multiplayer': () => `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="az-bg" x1="0" y1="0" x2="400" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#132a4a"/>
          <stop offset="1" stop-color="#081424"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#az-bg)"/>
      <circle cx="96" cy="92" r="54" fill="#18345a" stroke="#d4a24c" stroke-opacity="0.5" stroke-width="1.5"/>
      <circle cx="96" cy="92" r="42" stroke="#f3cf7a" stroke-opacity="0.2" stroke-dasharray="4 4"/>
      <rect x="70" y="66" width="22" height="22" rx="4" fill="#38bdf8" stroke="#f8f4ec" stroke-opacity="0.75"/>
      <rect x="98" y="66" width="22" height="22" rx="4" fill="#f59e0b" stroke="#f8f4ec" stroke-opacity="0.75"/>
      <rect x="70" y="94" width="22" height="22" rx="4" fill="#f8f4ec" stroke="#38bdf8" stroke-opacity="0.8"/>
      <rect x="98" y="94" width="22" height="22" rx="4" fill="#e11d48" stroke="#f8f4ec" stroke-opacity="0.75"/>
      <g transform="translate(218, 32) rotate(8)">
        <rect width="128" height="128" rx="10" fill="#0f233e" stroke="#d4a24c" stroke-opacity="0.55" stroke-width="1.6"/>
        <rect x="14" y="14" width="28" height="28" rx="4" fill="#38bdf8"/>
        <rect x="50" y="14" width="28" height="28" rx="4" fill="#f59e0b" fill-opacity="0.85"/>
        <rect x="86" y="14" width="28" height="28" rx="4" fill="#e11d48" fill-opacity="0.8"/>
        <rect x="14" y="50" width="28" height="28" rx="4" fill="#1e293b"/>
        <rect x="50" y="50" width="28" height="28" rx="4" fill="#38bdf8"/>
        <rect x="86" y="50" width="28" height="28" rx="4" fill="#f8f4ec"/>
        <rect x="14" y="86" width="28" height="28" rx="4" fill="#f8f4ec" fill-opacity="0.85"/>
        <rect x="50" y="86" width="28" height="28" rx="4" fill="#1e293b"/>
        <rect x="86" y="86" width="28" height="28" rx="4" fill="#38bdf8"/>
        <path d="M28 19L33 28L28 37L23 28Z" fill="#0b192c" fill-opacity="0.55"/>
        <path d="M64 55L69 64L64 73L59 64Z" fill="#0b192c" fill-opacity="0.55"/>
      </g>
    </svg>`,

  'bang-web': () => `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="bg-sky" x1="0" y1="0" x2="0" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#451a03"/>
          <stop offset="0.62" stop-color="#291206"/>
          <stop offset="1" stop-color="#140903"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#bg-sky)"/>
      <circle cx="200" cy="86" r="46" fill="#f59e0b" fill-opacity="0.22"/>
      <circle cx="200" cy="86" r="30" fill="#f59e0b" fill-opacity="0.34"/>
      <path d="M0 144L68 118L130 134L200 108L276 136L340 116L400 140V180H0V144Z" fill="#1c1008"/>
      <path d="M200 44L211 70L239 72L218 90L224 118L200 103L176 118L182 90L161 72L189 70L200 44Z" fill="#f5e6c8" fill-opacity="0.16" stroke="#f59e0b" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="200" cy="85" r="7" fill="#f59e0b"/>
      <rect x="46" y="42" width="44" height="62" rx="6" transform="rotate(-14 46 42)" fill="#2d1a0e" stroke="#e6cfa3" stroke-opacity="0.45"/>
      <rect x="308" y="40" width="44" height="62" rx="6" transform="rotate(14 308 40)" fill="#2d1a0e" stroke="#dc2626" stroke-opacity="0.65"/>
      <circle cx="330" cy="70" r="9" stroke="#dc2626" stroke-width="2"/>
      <path d="M330 57V83M317 70H343" stroke="#dc2626" stroke-width="1.6"/>
    </svg>`,

  'castelos-borgonha': () => `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="cb-bg" x1="0" y1="0" x2="400" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#3a2312"/>
          <stop offset="1" stop-color="#1a1008"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#cb-bg)"/>
      <g stroke="#f4e7c8" stroke-opacity="0.28" stroke-width="1.5">
        <polygon points="150,42 184,61 184,99 150,118 116,99 116,61" fill="#2e6a3a" fill-opacity="0.68"/>
        <polygon points="218,42 252,61 252,99 218,118 184,99 184,61" fill="#2c79bd" fill-opacity="0.62"/>
        <polygon points="184,99 218,118 218,156 184,175 150,156 150,118" fill="#d2a86f" fill-opacity="0.58"/>
        <polygon points="252,99 286,118 286,156 252,175 218,156 218,118" fill="#7fbb45" fill-opacity="0.55"/>
        <polygon points="116,99 150,118 150,156 116,175 82,156 82,118" fill="#7c828c" fill-opacity="0.55"/>
      </g>
      <path d="M138 94V68H144V74H150V68H156V74H162V68H168V94H138Z" fill="#f4e7c8" stroke="#3b2814" stroke-width="1.2"/>
      <rect x="294" y="42" width="44" height="44" rx="8" transform="rotate(12 294 42)" fill="#f4e7c8" stroke="#d9a93a" stroke-width="2"/>
      <circle cx="305" cy="57" r="3.5" fill="#3b2814"/>
      <circle cx="321" cy="61" r="3.5" fill="#3b2814"/>
      <circle cx="309" cy="73" r="3.5" fill="#3b2814"/>
      <circle cx="325" cy="77" r="3.5" fill="#3b2814"/>
      <circle cx="315" cy="67" r="3.5" fill="#b33a2b"/>
    </svg>`,

  'hive-multiplayer': () => `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="hv-bg" x1="0" y1="0" x2="400" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#171f2c"/>
          <stop offset="1" stop-color="#0b0f16"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#hv-bg)"/>
      <polygon points="164,46 196,64 196,100 164,118 132,100 132,64" fill="#faf6ee" stroke="#d8ccb8" stroke-width="2.2"/>
      <polygon points="230,46 262,64 262,100 230,118 198,100 198,64" fill="#1d2330" stroke="#f59e0b" stroke-width="2.2"/>
      <polygon points="197,102 229,120 229,156 197,174 165,156 165,120" fill="#faf6ee" stroke="#f59e0b" stroke-width="2.2"/>
      <polygon points="263,102 295,120 295,156 263,174 231,156 231,120" fill="#1d2330" stroke="#475569" stroke-width="1.8"/>
      <polygon points="131,102 163,120 163,156 131,174 99,156 99,120" fill="#1d2330" stroke="#475569" stroke-width="1.8"/>
      <circle cx="164" cy="82" r="10" fill="#f59e0b"/>
      <circle cx="230" cy="82" r="10" fill="#f59e0b" fill-opacity="0.85"/>
      <path d="M197 127L208 139L197 151L186 139L197 127Z" fill="#1d2330"/>
    </svg>`,

  'kelp-tubarao-vs-polvo': () => `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="kp-bg" x1="0" y1="0" x2="400" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#082433"/>
          <stop offset="1" stop-color="#030f16"/>
        </linearGradient>
        <radialGradient id="kp-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(210 90) rotate(90) scale(80 140)">
          <stop stop-color="#14b8a6" stop-opacity="0.34"/>
          <stop offset="1" stop-color="#04131c" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="180" fill="url(#kp-bg)"/>
      <rect width="400" height="180" fill="url(#kp-glow)"/>
      <path d="M58 180C46 138 72 104 54 62C46 42 58 24 66 16" stroke="#14b8a6" stroke-opacity="0.45" stroke-width="6" stroke-linecap="round"/>
      <path d="M84 180C94 142 74 114 90 78" stroke="#22d3ee" stroke-opacity="0.32" stroke-width="4" stroke-linecap="round"/>
      <path d="M336 180C324 134 348 102 332 52" stroke="#14b8a6" stroke-opacity="0.4" stroke-width="6" stroke-linecap="round"/>
      <path d="M114 110C132 70 166 52 204 58C188 76 188 94 202 110H114Z" fill="#f43f5e" fill-opacity="0.28" stroke="#f43f5e" stroke-width="2"/>
      <circle cx="268" cy="88" r="24" fill="#14b8a6" fill-opacity="0.24" stroke="#22d3ee" stroke-width="2"/>
      <path d="M250 104C244 126 232 136 226 144M262 110C260 130 256 142 254 150M276 110C280 130 286 140 292 148M286 104C296 120 306 128 314 134" stroke="#22d3ee" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="260" cy="86" r="3" fill="#f3f0e8"/>
      <circle cx="276" cy="86" r="3" fill="#f3f0e8"/>
      <circle cx="152" cy="40" r="3" fill="#22d3ee" fill-opacity="0.6"/>
      <circle cx="222" cy="34" r="4" fill="#14b8a6" fill-opacity="0.5"/>
    </svg>`,

  'jaipur-online': () => `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="jp-bg" x1="0" y1="0" x2="400" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#2c0f22"/>
          <stop offset="1" stop-color="#110712"/>
        </linearGradient>
        <radialGradient id="jp-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(200 84) rotate(90) scale(78 130)">
          <stop stop-color="#ec4899" stop-opacity="0.3"/>
          <stop offset="1" stop-color="#240b1c" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="180" fill="url(#jp-bg)"/>
      <rect width="400" height="180" fill="url(#jp-glow)"/>
      <path d="M92 146V78C92 48 140 30 200 30C260 30 308 48 308 78V146" stroke="#f59e0b" stroke-opacity="0.6" stroke-width="2"/>
      <path d="M112 146V84C112 58 152 44 200 44C248 44 288 58 288 84V146" fill="#ec4899" fill-opacity="0.1" stroke="#ec4899" stroke-opacity="0.55" stroke-width="1.5"/>
      <path d="M72 146H328" stroke="#f4d68c" stroke-opacity="0.65" stroke-width="2"/>
      <polygon points="200,56 226,84 200,112 174,84" fill="#ec4899" fill-opacity="0.34" stroke="#f472b6" stroke-width="2"/>
      <polygon points="200,68 214,84 200,100 186,84" fill="#f4d68c" fill-opacity="0.85"/>
      <circle cx="136" cy="116" r="16" fill="#f59e0b" fill-opacity="0.22" stroke="#f4d68c" stroke-width="1.8"/>
      <circle cx="136" cy="116" r="7" fill="#f4d68c"/>
      <circle cx="264" cy="116" r="16" fill="#14b8a6" fill-opacity="0.22" stroke="#5eead4" stroke-width="1.8"/>
      <polygon points="264,106 273,116 264,126 255,116" fill="#5eead4"/>
    </svg>`,

  'dixit-online': () => `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="dx-bg" x1="0" y1="0" x2="400" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#1e1636"/>
          <stop offset="1" stop-color="#0b0816"/>
        </linearGradient>
        <radialGradient id="dx-aura" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(200 84) rotate(90) scale(76 125)">
          <stop stop-color="#c084fc" stop-opacity="0.34"/>
          <stop offset="1" stop-color="#0f0c1d" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="180" fill="url(#dx-bg)"/>
      <rect width="400" height="180" fill="url(#dx-aura)"/>
      <circle cx="72" cy="40" r="2.2" fill="#f5c451"/>
      <circle cx="122" cy="28" r="1.8" fill="#e9d5ff"/>
      <circle cx="312" cy="36" r="2.4" fill="#f5c451"/>
      <circle cx="344" cy="68" r="1.8" fill="#c084fc"/>
      <circle cx="94" cy="134" r="2" fill="#c084fc"/>
      <rect x="92" y="48" width="54" height="80" rx="8" transform="rotate(-13 92 48)" fill="#18122e" stroke="#c084fc" stroke-opacity="0.65" stroke-width="1.6"/>
      <rect x="254" y="42" width="54" height="80" rx="8" transform="rotate(13 254 42)" fill="#18122e" stroke="#c084fc" stroke-opacity="0.65" stroke-width="1.6"/>
      <rect x="167" y="34" width="66" height="98" rx="10" fill="#231942" stroke="#f5c451" stroke-width="2"/>
      <path d="M206 60C193 62 184 73 186 86C188 97 198 105 209 104C199 101 194 92 195 82C196 71 201 64 206 60Z" fill="#f5c451"/>
      <circle cx="212" cy="74" r="3" fill="#e9d5ff"/>
      <path d="M180 116C192 108 208 108 220 116" stroke="#c084fc" stroke-opacity="0.7" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,

  'citadels': () => `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ct-bg" x1="0" y1="0" x2="400" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#13223d"/>
          <stop offset="1" stop-color="#091120"/>
        </linearGradient>
        <radialGradient id="ct-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(200 74) rotate(90) scale(76 125)">
          <stop stop-color="#60a5fa" stop-opacity="0.28"/>
          <stop offset="1" stop-color="#0c1629" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="180" fill="url(#ct-bg)"/>
      <rect width="400" height="180" fill="url(#ct-glow)"/>
      <path d="M96 150H304" stroke="#60a5fa" stroke-opacity="0.5" stroke-width="2"/>
      <rect x="118" y="88" width="42" height="62" fill="#172847" stroke="#60a5fa" stroke-opacity="0.65" stroke-width="1.5"/>
      <path d="M114 88L139 58L164 88H114Z" fill="#1e3a66" stroke="#93c5fd" stroke-width="1.5"/>
      <rect x="172" y="64" width="56" height="86" fill="#1b3157" stroke="#f4d68c" stroke-opacity="0.7" stroke-width="1.8"/>
      <path d="M168 64L200 32L232 64H168Z" fill="#234275" stroke="#f4d68c" stroke-width="1.8"/>
      <rect x="240" y="92" width="42" height="58" fill="#172847" stroke="#60a5fa" stroke-opacity="0.65" stroke-width="1.5"/>
      <path d="M236 92L261 62L286 92H236Z" fill="#1e3a66" stroke="#93c5fd" stroke-width="1.5"/>
      <path d="M188 150V118C188 111 193 106 200 106C207 106 212 111 212 118V150H188Z" fill="#0c1629" stroke="#f4d68c" stroke-width="1.5"/>
      <path d="M188 26L194 18L200 24L206 18L212 26H188Z" fill="#f4d68c"/>
      <circle cx="72" cy="112" r="14" fill="#f4d68c" fill-opacity="0.2" stroke="#f4d68c" stroke-width="1.8"/>
      <circle cx="72" cy="112" r="6" fill="#f4d68c"/>
      <rect x="308" y="68" width="38" height="54" rx="5" transform="rotate(10 308 68)" fill="#182742" stroke="#60a5fa" stroke-opacity="0.7" stroke-width="1.5"/>
    </svg>`,

  'truco': () => `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="tr-bg" x1="0" y1="0" x2="400" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#112b1e"/>
          <stop offset="1" stop-color="#08150f"/>
        </linearGradient>
        <radialGradient id="tr-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(200 90) rotate(90) scale(78 135)">
          <stop stop-color="#ef4444" stop-opacity="0.22"/>
          <stop offset="1" stop-color="#0d1f16" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="180" fill="url(#tr-bg)"/>
      <rect width="400" height="180" fill="url(#tr-glow)"/>
      <ellipse cx="200" cy="108" rx="134" ry="44" fill="#133826" stroke="#f4d68c" stroke-opacity="0.24" stroke-width="1.5"/>
      <g transform="translate(114 40) rotate(-14)">
        <rect width="58" height="84" rx="8" fill="#faf6ee" stroke="#d8ccb8" stroke-width="1.5"/>
        <path d="M29 26C21 35 19 42 24 47C27 50 31 50 34 47C39 42 37 35 29 26Z" fill="#ef4444"/>
        <path d="M29 48L25 57H33L29 48Z" fill="#ef4444"/>
      </g>
      <g transform="translate(171 26)">
        <rect width="60" height="88" rx="8" fill="#faf6ee" stroke="#f4d68c" stroke-width="2"/>
        <path d="M30 28C22 36 20 43 24 47C27 50 30 49 30 49C30 49 33 50 36 47C40 43 38 36 30 28Z" fill="#111827"/>
        <circle cx="24" cy="44" r="5" fill="#111827"/>
        <circle cx="36" cy="44" r="5" fill="#111827"/>
        <circle cx="30" cy="34" r="5" fill="#111827"/>
        <path d="M30 47L26 58H34L30 47Z" fill="#111827"/>
      </g>
      <g transform="translate(228 40) rotate(14)">
        <rect width="58" height="84" rx="8" fill="#faf6ee" stroke="#d8ccb8" stroke-width="1.5"/>
        <polygon points="29,28 40,44 29,60 18,44" fill="#ef4444"/>
      </g>
      <circle cx="88" cy="126" r="15" fill="#ef4444" fill-opacity="0.24" stroke="#f4d68c" stroke-width="1.8"/>
      <text x="88" y="130" text-anchor="middle" fill="#f4d68c" font-family="sans-serif" font-size="11" font-weight="700">3</text>
      <circle cx="312" cy="126" r="15" fill="#f4d68c" fill-opacity="0.2" stroke="#f4d68c" stroke-width="1.8"/>
      <text x="312" y="130" text-anchor="middle" fill="#f4d68c" font-family="sans-serif" font-size="10" font-weight="700">12</text>
    </svg>`,

  'brass': () => `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="br-bg" x1="0" y1="0" x2="400" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#241c15"/>
          <stop offset="1" stop-color="#100d0a"/>
        </linearGradient>
        <radialGradient id="br-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(200 92) rotate(90) scale(76 130)">
          <stop stop-color="#d4a24c" stop-opacity="0.26"/>
          <stop offset="1" stop-color="#12100e" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="180" fill="url(#br-bg)"/>
      <rect width="400" height="180" fill="url(#br-glow)"/>
      <path d="M40 132Q120 96 200 124T360 104" stroke="#b86b3a" stroke-opacity="0.55" stroke-width="3" stroke-dasharray="7 6"/>
      <circle cx="116" cy="84" r="34" fill="#1e1915" stroke="#d4a24c" stroke-width="3" stroke-dasharray="10 6"/>
      <circle cx="116" cy="84" r="14" fill="#28211b" stroke="#f0c46d" stroke-width="2"/>
      <path d="M180 144V82H208V60H234V144H180Z" fill="#28211b" stroke="#d4a24c" stroke-width="1.8"/>
      <rect x="242" y="42" width="14" height="102" fill="#1e1915" stroke="#b86b3a" stroke-width="1.6"/>
      <circle cx="256" cy="30" r="9" fill="#f3ead8" fill-opacity="0.16"/>
      <circle cx="272" cy="22" r="12" fill="#f3ead8" fill-opacity="0.12"/>
      <circle cx="308" cy="108" r="24" fill="#1e1915" stroke="#b86b3a" stroke-width="2.5" stroke-dasharray="8 5"/>
      <circle cx="308" cy="108" r="9" fill="#d4a24c"/>
    </svg>`,

  'noir': () => `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="nr-bg" x1="0" y1="0" x2="400" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#141824"/>
          <stop offset="1" stop-color="#07090e"/>
        </linearGradient>
        <linearGradient id="nr-beam" x1="200" y1="10" x2="200" y2="165" gradientUnits="userSpaceOnUse">
          <stop stop-color="#f7d58b" stop-opacity="0.34"/>
          <stop offset="1" stop-color="#0b0d13" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#nr-bg)"/>
      <polygon points="200,12 108,166 292,166" fill="url(#nr-beam)"/>
      <path d="M0 150H54V92H88V150H116V70H154V150H246V64H284V150H314V100H348V150H400V180H0V150Z" fill="#0b0d13" stroke="#e5a93c" stroke-opacity="0.22"/>
      <rect x="132" y="54" width="44" height="64" rx="6" transform="rotate(-12 132 54)" fill="#161b29" stroke="#e5a93c" stroke-opacity="0.7" stroke-width="1.6"/>
      <rect x="224" y="46" width="44" height="64" rx="6" transform="rotate(12 224 46)" fill="#161b29" stroke="#f4efe6" stroke-opacity="0.55" stroke-width="1.6"/>
      <rect x="176" y="42" width="48" height="72" rx="7" fill="#1e2436" stroke="#f7d58b" stroke-width="2"/>
      <circle cx="200" cy="74" r="10" fill="#e5a93c" fill-opacity="0.28" stroke="#f7d58b" stroke-width="1.6"/>
      <path d="M188 98H212" stroke="#f7d58b" stroke-width="2" stroke-linecap="round"/>
    </svg>`
};

window.renderGameArt = function renderGameArt(slug, accent = '#e5b85c') {
  if (GAME_ART_MAP[slug]) {
    return GAME_ART_MAP[slug]();
  }
  return `
    <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="400" height="180" fill="#101723"/>
      <circle cx="200" cy="90" r="46" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="2"/>
      <polygon points="200,56 230,90 200,124 170,90" fill="${accent}" fill-opacity="0.6"/>
    </svg>`;
};
