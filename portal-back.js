(() => {
  if (window.__portalBackInitialized) return;
  window.__portalBackInitialized = true;

  const STORAGE_COLLAPSED = 'portal_back_collapsed';
  const STORAGE_POS = 'portal_back_pos';

  const currentScript = document.currentScript;
  const portalUrl = (() => {
    try {
      if (currentScript && currentScript.src) {
        return new URL('index.html', currentScript.src).href;
      }
    } catch (_) {}
    return '../../index.html';
  })();

  const host = document.createElement('div');
  host.id = 'portal-back-host';
  host.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:2147483000;touch-action:none;';

  const shadow = host.attachShadow({ mode: 'open' });

  const style = document.createElement('style');
  style.textContent = `
    :host {
      all: initial;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    }
    .wrap {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 4px;
      border-radius: 999px;
      background: rgba(11, 16, 26, 0.84);
      border: 1px solid rgba(229, 184, 92, 0.32);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      opacity: 0.78;
      transition: opacity 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
      user-select: none;
    }
    .wrap:hover,
    .wrap:focus-within {
      opacity: 1;
      border-color: rgba(244, 214, 140, 0.6);
    }
    .link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 11px 6px 9px;
      border-radius: 999px;
      color: #f3f0e8;
      text-decoration: none;
      font-size: 12.5px;
      font-weight: 600;
      letter-spacing: 0.01em;
      line-height: 1;
      cursor: pointer;
      transition: background 0.16s ease, color 0.16s ease;
    }
    .link:hover {
      background: rgba(229, 184, 92, 0.16);
      color: #f4d68c;
    }
    .link svg {
      width: 14px;
      height: 14px;
      color: #e5b85c;
      flex-shrink: 0;
    }
    .toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      border: none;
      border-radius: 999px;
      background: transparent;
      color: #9aa6bd;
      font-size: 14px;
      line-height: 1;
      cursor: pointer;
      padding: 0;
      transition: background 0.16s ease, color 0.16s ease;
    }
    .toggle:hover {
      background: rgba(255, 255, 255, 0.08);
      color: #f3f0e8;
    }
    .wrap.collapsed {
      padding: 3px;
      gap: 0;
    }
    .wrap.collapsed .link {
      display: none;
    }
    .wrap.collapsed .toggle {
      width: 28px;
      height: 28px;
      color: #e5b85c;
      font-size: 15px;
    }
  `;

  const wrap = document.createElement('div');
  wrap.className = 'wrap';
  wrap.setAttribute('role', 'navigation');
  wrap.setAttribute('aria-label', 'Navegação do Portal de Jogos');

  const link = document.createElement('a');
  link.className = 'link';
  link.href = portalUrl;
  link.title = 'Voltar ao Portal de Jogos (arraste para mover)';
  link.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M15 18l-6-6 6-6"/>
    </svg>
    <span>Portal</span>
  `;

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'toggle';

  const applyCollapsed = (collapsed) => {
    wrap.classList.toggle('collapsed', collapsed);
    toggle.textContent = collapsed ? '⌂' : '−';
    toggle.title = collapsed ? 'Expandir botão do Portal' : 'Recolher botão do Portal';
    toggle.setAttribute('aria-label', toggle.title);
    try {
      sessionStorage.setItem(STORAGE_COLLAPSED, collapsed ? '1' : '0');
    } catch (_) {}
  };

  let isCollapsed = false;
  try {
    isCollapsed = sessionStorage.getItem(STORAGE_COLLAPSED) === '1';
  } catch (_) {}
  applyCollapsed(isCollapsed);

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    isCollapsed = !isCollapsed;
    applyCollapsed(isCollapsed);
  });

  // Restaura posição customizada se salva na sessão
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_POS) || 'null');
    if (saved && typeof saved.left === 'number' && typeof saved.top === 'number') {
      host.style.bottom = 'auto';
      host.style.left = Math.max(8, Math.min(window.innerWidth - 60, saved.left)) + 'px';
      host.style.top = Math.max(8, Math.min(window.innerHeight - 44, saved.top)) + 'px';
    }
  } catch (_) {}

  // Suporte a arrastar (pointer events) distinguindo clique de arraste (> 6px)
  let dragStart = null;
  let didDrag = false;

  wrap.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const rect = host.getBoundingClientRect();
    dragStart = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origLeft: rect.left,
      origTop: rect.top
    };
    didDrag = false;
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragStart || e.pointerId !== dragStart.pointerId) return;
    const dx = e.clientX - dragStart.startX;
    const dy = e.clientY - dragStart.startY;
    if (!didDrag && Math.hypot(dx, dy) < 6) return;
    didDrag = true;

    const maxLeft = Math.max(8, window.innerWidth - host.offsetWidth - 8);
    const maxTop = Math.max(8, window.innerHeight - host.offsetHeight - 8);
    const nextLeft = Math.max(8, Math.min(maxLeft, dragStart.origLeft + dx));
    const nextTop = Math.max(8, Math.min(maxTop, dragStart.origTop + dy));

    host.style.bottom = 'auto';
    host.style.left = nextLeft + 'px';
    host.style.top = nextTop + 'px';
  });

  const endDrag = (e) => {
    if (!dragStart || e.pointerId !== dragStart.pointerId) return;
    if (didDrag) {
      const rect = host.getBoundingClientRect();
      try {
        sessionStorage.setItem(STORAGE_POS, JSON.stringify({ left: rect.left, top: rect.top }));
      } catch (_) {}
      setTimeout(() => { didDrag = false; }, 60);
    }
    dragStart = null;
  };

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  link.addEventListener('click', (e) => {
    if (didDrag) {
      e.preventDefault();
    }
  });

  wrap.appendChild(link);
  wrap.appendChild(toggle);
  shadow.appendChild(style);
  shadow.appendChild(wrap);

  const mount = () => {
    if (document.body && !document.getElementById('portal-back-host')) {
      document.body.appendChild(host);
    }
  };

  if (document.body) {
    mount();
  } else {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  }
})();
