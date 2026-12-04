/**
 * Catálogo do Portal de Jogos.
 *
 * COMO ADICIONAR UM NOVO JOGO NO FUTURO:
 * 1. Copie a pasta do jogo para ./jogos/<slug-do-jogo>/index.html
 *    (opcional: inclua <script src="../../portal-back.js" defer></script> antes de </body>).
 * 2. Adicione um novo objeto ao array window.GAMES_CATALOG abaixo.
 * 3. Opcionalmente adicione uma ilustração SVG em GAME_ART_MAP usando o mesmo slug.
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
    description:
      'Selecione azulejos das fábricas com precisão e decore as paredes do Palácio de Évora sem desperdiçar peças.',
    highlights: [
      'Planejamento tático de fileiras e bônus de parede completa',
