(function () {
  const state = {
    apps: [],
    filtered: []
  };

  const els = {
    grid: document.getElementById('appsGrid'),
    loading: document.getElementById('loading'),
    error: document.getElementById('error'),
    empty: document.getElementById('emptyState'),
    search: document.getElementById('searchInput')
  };

  function setHidden(el, hidden) {
    if (!el) return;
    el.hidden = hidden;
  }

  function formatSizeMb(sizeMb) {
    if (typeof sizeMb !== 'number') return '';
    return `${sizeMb.toFixed(1)} Mo`;
  }

  function appIconLetter(name) {
    return (name || '?').trim().charAt(0).toUpperCase();
  }

  function createAppCard(app) {
    const card = document.createElement('article');
    card.className = 'app-card';

    const icon = document.createElement('div');
    icon.className = 'app-icon';
    if (app.icon) {
      const img = document.createElement('img');
      img.src = app.icon;
      img.alt = `Icône ${app.name}`;
      img.width = 56; img.height = 56; img.loading = 'lazy';
      img.style.borderRadius = '12px';
      icon.replaceChildren(img);
    } else {
      icon.textContent = appIconLetter(app.name);
    }

    const body = document.createElement('div');
    body.className = 'app-body';

    const title = document.createElement('h3');
    title.className = 'app-title';
    title.textContent = app.name || 'Application';

    const desc = document.createElement('p');
    desc.className = 'app-desc';
    desc.textContent = app.description || '';

    const meta = document.createElement('div');
    meta.className = 'app-meta';
    const version = app.version ? `v${app.version}` : '';
    const size = app.sizeMB ? ` • ${formatSizeMb(app.sizeMB)}` : '';
    meta.textContent = `${version}${size}`;

    const actions = document.createElement('div');
    actions.className = 'app-actions';

    const downloadBtn = document.createElement('a');
    downloadBtn.className = 'btn primary';
    downloadBtn.textContent = 'Télécharger APK';
    downloadBtn.href = app.apk;
    downloadBtn.download = '';
    downloadBtn.setAttribute('aria-label', `Télécharger ${app.name}`);

    const detailsBtn = document.createElement('a');
    detailsBtn.className = 'btn ghost';
    detailsBtn.textContent = 'Détails';
    detailsBtn.href = app.homepage || '#';
    detailsBtn.target = '_blank';
    detailsBtn.rel = 'noopener';
    if (!app.homepage) { detailsBtn.style.display = 'none'; }

    actions.appendChild(downloadBtn);
    actions.appendChild(detailsBtn);

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(meta);
    body.appendChild(actions);

    card.appendChild(icon);
    card.appendChild(body);
    return card;
  }

  function render(apps) {
    els.grid.innerHTML = '';
    apps.forEach(app => els.grid.appendChild(createAppCard(app)));
    setHidden(els.empty, apps.length !== 0);
  }

  function applySearch() {
    const q = (els.search.value || '').toLowerCase().trim();
    if (!q) {
      state.filtered = state.apps.slice();
    } else {
      state.filtered = state.apps.filter(app => {
        const hay = `${app.name} ${app.description} ${app.version}`.toLowerCase();
        return hay.includes(q);
      });
    }
    render(state.filtered);
  }

  async function loadApps() {
    try {
      const res = await fetch('apps/apps.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      state.apps = Array.isArray(data) ? data : (Array.isArray(data.apps) ? data.apps : []);
      setHidden(els.loading, true);
      applySearch();
    } catch (e) {
      console.error('Erreur de chargement des apps:', e);
      setHidden(els.loading, true);
      setHidden(els.error, false);
    }
  }

  function init() {
    setHidden(els.loading, false);
    els.search.addEventListener('input', applySearch);
    loadApps();
  }

  document.addEventListener('DOMContentLoaded', init);
})();


