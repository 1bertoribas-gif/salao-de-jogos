(() => {
  const FAVORITES_KEY = 'portal_jogos_favorites';
  const RECENT_KEY = 'portal_jogos_recent';

  const games = Array.isArray(window.GAMES_CATALOG) ? window.GAMES_CATALOG : [];

  const state = {
    query: '',
    filter: 'all',
    sort: 'featured',
    favorites: loadArray(FAVORITES_KEY),
    recent: loadArray(RECENT_KEY),
    activeGameSlug: null
  };

  const els = {
    grid: document.getElementById('games-grid'),
    emptyState: document.getElementById('empty-state'),
    emptyReset: document.getElementById('empty-reset-btn'),
    searchInput: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    sortSelect: document.getElementById('sort-select'),
    filterChips: document.getElementById('filter-chips'),
    statTotalGames: document.getElementById('stat-total-games'),
    statBotsGames: document.getElementById('stat-bots-games'),
    chipGroupLabel: document.getElementById('chip-group-label'),
    resultsSummary: document.getElementById('results-summary'),
    recentSection: document.getElementById('recent-section'),
    recentChips: document.getElementById('recent-chips'),
    clearRecentBtn: document.getElementById('clear-recent-btn'),
    randomBtn: document.getElementById('random-game-btn'),
    publishBtn: document.getElementById('open-publish-btn'),
    publishBtnFooter: document.getElementById('open-publish-footer'),
    detailModal: document.getElementById('detail-modal'),
    detailBanner: document.getElementById('detail-banner'),
    detailKicker: document.getElementById('detail-kicker'),
    detailTitle: document.getElementById('detail-title'),
    detailSubtitle: document.getElementById('detail-subtitle'),
    detailMeta: document.getElementById('detail-meta'),
    detailDesc: document.getElementById('detail-desc'),
    detailHighlights: document.getElementById('detail-highlights'),
    detailPlayLink: document.getElementById('detail-play-link'),
    detailNewTabLink: document.getElementById('detail-newtab-link'),
    detailCopyBtn: document.getElementById('detail-copy-btn'),
    publishModal: document.getElementById('publish-modal'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;

  function loadArray(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveArray(key, arr) {
    try {
      localStorage.setItem(key, JSON.stringify(arr));
    } catch (_) {}
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove('visible');
    }, 2200);
  }

  function normalizeText(value) {
    return (value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function recordRecent(slug) {
    state.recent = [slug, ...state.recent.filter((item) => item !== slug)].slice(0, 5);
    saveArray(RECENT_KEY, state.recent);
  }

  function toggleFavorite(slug) {
    const exists = state.favorites.includes(slug);
    state.favorites = exists
      ? state.favorites.filter((item) => item !== slug)
      : [...state.favorites, slug];
    saveArray(FAVORITES_KEY, state.favorites);
    showToast(exists ? 'Removido dos favoritos' : 'Adicionado aos favoritos');
    renderAll();
  }

  function matchesFilter(game, filter) {
    if (filter === 'duel') return game.isDuel;
    if (filter === 'group') return game.maxPlayers > 2;
    if (filter === 'bots') return game.hasBots;
    if (filter === 'favorites') return state.favorites.includes(game.slug);
    return true;
  }

  function matchesQuery(game, query) {
    if (!query) return true;
    const haystack = normalizeText(
      [
        game.title,
        game.subtitle,
        game.category,
        game.description,
        game.playersLabel,
        ...(game.modes || []),
        ...(game.highlights || [])
      ].join(' ')
    );
    return haystack.includes(normalizeText(query));
  }

  function sortGames(list, sortKey) {
    const copy = [...list];
    if (sortKey === 'az') {
      copy.sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
    } else if (sortKey === 'players') {
      copy.sort((a, b) => b.maxPlayers - a.maxPlayers || a.featuredOrder - b.featuredOrder);
    } else if (sortKey === 'fastest') {
      copy.sort((a, b) => a.durationMinutes - b.durationMinutes);
    } else {
      copy.sort((a, b) => a.featuredOrder - b.featuredOrder);
    }
    return copy;
  }

  function getFilteredGames() {
    const filtered = games.filter(
      (game) => matchesFilter(game, state.filter) && matchesQuery(game, state.query)
    );
    return sortGames(filtered, state.sort);
  }

  function renderFilterCounts() {
    const counts = {
      all: games.length,
      duel: games.filter((g) => matchesFilter(g, 'duel')).length,
      group: games.filter((g) => matchesFilter(g, 'group')).length,
      bots: games.filter((g) => matchesFilter(g, 'bots')).length,
      favorites: games.filter((g) => matchesFilter(g, 'favorites')).length
    };

    els.filterChips.querySelectorAll('.chip').forEach((chip) => {
      const key = chip.dataset.filter;
      chip.classList.toggle('active', key === state.filter);
      const countEl = chip.querySelector('.chip-count');
      if (countEl && Object.prototype.hasOwnProperty.call(counts, key)) {
        countEl.textContent = counts[key];
      }
    });
  }

  function renderRecentBar() {
    const validRecent = state.recent
      .map((slug) => games.find((g) => g.slug === slug))
      .filter(Boolean);

    if (validRecent.length === 0) {
      els.recentSection.hidden = true;
      return;
    }

    els.recentSection.hidden = false;
    els.recentChips.innerHTML = '';

    validRecent.forEach((game) => {
      const link = document.createElement('a');
      link.className = 'recent-chip';
      link.href = game.path;
      link.innerHTML = `
        <span class="recent-dot" style="background:${game.accent}"></span>
        <span>${escapeHtml(game.title)}</span>
      `;
      link.addEventListener('click', () => recordRecent(game.slug));
      els.recentChips.appendChild(link);
    });
  }

  function renderGamesGrid() {
    const list = getFilteredGames();
    els.grid.innerHTML = '';

    els.resultsSummary.textContent =
      list.length === games.length
        ? `Exibindo todos os ${games.length} jogos`
        : `${list.length} de ${games.length} jogos encontrados`;

    if (list.length === 0) {
      els.grid.hidden = true;
      els.emptyState.hidden = false;
      return;
    }

    els.grid.hidden = false;
    els.emptyState.hidden = true;

    list.forEach((game) => {
      const isFav = state.favorites.includes(game.slug);
      const card = document.createElement('article');
      card.className = 'game-card';
      card.dataset.slug = game.slug;
      card.style.setProperty('--card-accent', game.accent);
      card.style.setProperty('--card-accent-soft', game.accentSoft);

      const badgesHtml = game.modes
        .map((mode) => {
          const isBot = mode.toLowerCase().includes('bot') || mode.toLowerCase().includes('ia');
          return `<span class="badge ${isBot ? 'badge-bot' : ''}">${escapeHtml(mode)}</span>`;
        })
        .join('');

      card.innerHTML = `
        <div class="card-banner">
          ${window.renderGameArt(game.slug, game.accent)}
          <div class="card-badges">${badgesHtml}</div>
          <button
            type="button"
            class="fav-btn ${isFav ? 'active' : ''}"
            aria-label="${isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}"
            title="${isFav ? 'Remover dos favoritos' : 'Favoritar jogo'}"
          >${isFav ? '★' : '☆'}</button>
        </div>
        <div class="card-body">
          <div class="card-kicker">${escapeHtml(game.category)}</div>
          <h2 class="card-title">${escapeHtml(game.title)}</h2>
          <div class="card-subtitle">${escapeHtml(game.subtitle)}</div>
          <p class="card-desc">${escapeHtml(game.description)}</p>
          <div class="card-meta">
            <span class="meta-pill">👥 ${escapeHtml(game.playersLabel)}</span>
            <span class="meta-pill">⏱ ${escapeHtml(game.durationLabel)}</span>
          </div>
          <div class="card-actions">
            <a class="btn btn-primary btn-play" href="${game.path}">Jogar Agora →</a>
            <button type="button" class="btn btn-details">Detalhes</button>
          </div>
        </div>
      `;

      card.querySelector('.fav-btn').addEventListener('click', () => {
        toggleFavorite(game.slug);
      });

      card.querySelector('.btn-play').addEventListener('click', () => {
        recordRecent(game.slug);
      });

      card.querySelector('.btn-details').addEventListener('click', () => {
        openDetailModal(game.slug);
      });

      els.grid.appendChild(card);
    });
  }

  function openModal(modalEl) {
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.style.overflow = '';
    }
  }

  function openDetailModal(slug) {
    const game = games.find((g) => g.slug === slug);
    if (!game) return;
    state.activeGameSlug = slug;

    els.detailBanner.innerHTML = window.renderGameArt(game.slug, game.accent);
    els.detailKicker.textContent = game.category;
    els.detailKicker.style.color = game.accent;
    els.detailTitle.textContent = game.title;
    els.detailSubtitle.textContent = game.subtitle;
    els.detailDesc.textContent = game.description;

    els.detailMeta.innerHTML = [
      `<span class="meta-pill">👥 ${escapeHtml(game.playersLabel)}</span>`,
      `<span class="meta-pill">⏱ ${escapeHtml(game.durationLabel)}</span>`,
      ...game.modes.map((m) => `<span class="meta-pill">🎮 ${escapeHtml(m)}</span>`)
    ].join('');

    els.detailHighlights.innerHTML = (game.highlights || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    els.detailPlayLink.href = game.path;
    els.detailNewTabLink.href = game.path;

    openModal(els.detailModal);
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderHeroStats() {
    const total = games.length;
    const bots = games.filter((g) => g.hasBots).length;
    const maxPlayers = Math.max(2, ...games.map((g) => g.maxPlayers || 2));

    if (els.statTotalGames) {
      els.statTotalGames.textContent = `${total} ${total === 1 ? 'jogo completo' : 'jogos completos'}`;
    }
    if (els.statBotsGames) {
      els.statBotsGames.textContent = `🤖 ${bots} ${bots === 1 ? 'jogo com Bots (IA)' : 'jogos com Bots (IA)'}`;
    }
    if (els.chipGroupLabel) {
      els.chipGroupLabel.textContent = `Grupo (2–${maxPlayers})`;
    }
  }

  function renderAll() {
    renderHeroStats();
    renderFilterCounts();
    renderRecentBar();
    renderGamesGrid();
  }

  // Event Listeners
  els.searchInput.addEventListener('input', (e) => {
    state.query = e.target.value.trim();
    els.searchClear.classList.toggle('visible', Boolean(state.query));
    renderAll();
  });

  els.searchClear.addEventListener('click', () => {
    state.query = '';
    els.searchInput.value = '';
    els.searchClear.classList.remove('visible');
    els.searchInput.focus();
    renderAll();
  });

  els.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderAll();
  });

  els.filterChips.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.filter = chip.dataset.filter || 'all';
    renderAll();
  });

  els.emptyReset.addEventListener('click', () => {
    state.query = '';
    state.filter = 'all';
    els.searchInput.value = '';
    els.searchClear.classList.remove('visible');
    renderAll();
  });

  els.clearRecentBtn.addEventListener('click', () => {
    state.recent = [];
    saveArray(RECENT_KEY, []);
    renderRecentBar();
    showToast('Histórico recente limpo');
  });

  els.randomBtn.addEventListener('click', () => {
    const pool = getFilteredGames();
    const candidates = pool.length > 0 ? pool : games;
    if (candidates.length === 0) return;
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    const card = els.grid.querySelector(`[data-slug="${picked.slug}"]`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.remove('is-highlighted');
      void card.offsetWidth;
      card.classList.add('is-highlighted');
    }
    openDetailModal(picked.slug);
  });

  [els.publishBtn, els.publishBtnFooter].forEach((btn) => {
    if (btn) {
      btn.addEventListener('click', () => openModal(els.publishModal));
    }
  });

  els.detailPlayLink.addEventListener('click', () => {
    if (state.activeGameSlug) recordRecent(state.activeGameSlug);
  });

  els.detailNewTabLink.addEventListener('click', () => {
    if (state.activeGameSlug) recordRecent(state.activeGameSlug);
  });

  els.detailCopyBtn.addEventListener('click', async () => {
    const game = games.find((g) => g.slug === state.activeGameSlug);
    if (!game) return;
    const fullUrl = new URL(game.path, window.location.href).href;
    try {
      await navigator.clipboard.writeText(fullUrl);
      showToast('Link do jogo copiado!');
    } catch (_) {
      showToast('Copie o endereço na barra do navegador');
    }
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop || e.target.closest('[data-close-modal]')) {
        closeModal(backdrop);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const opened = document.querySelector('.modal-backdrop.open');
      if (opened) {
        closeModal(opened);
        return;
      }
      if (document.activeElement === els.searchInput && els.searchInput.value) {
        state.query = '';
        els.searchInput.value = '';
        els.searchClear.classList.remove('visible');
        renderAll();
      }
      return;
    }

    if (
      e.key === '/' &&
      document.activeElement !== els.searchInput &&
      !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
    ) {
      e.preventDefault();
      els.searchInput.focus();
    }
  });

  renderAll();
})();
