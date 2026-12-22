(() => {
  'use strict';

  const items = window.TK_SOFTWARE || [];
  const e = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const published = product =>
    product.status === 'available' &&
    /^\d{4}-\d{2}-\d{2}$/.test(product.date || '') &&
    product.release?.verified === true &&
    Boolean(product.release.zip);
  const download = product =>
    published(product) && product.release?.verified === true && product.release.zip
      ? product.release.zip : null;
  const detailsUrl = product => `producto.html?app=${encodeURIComponent(product.id)}`;
  const button = (url, label, secondary = false) => url
    ? `<a class="btn${secondary ? ' secondary' : ''}" href="${e(url)}">${e(label)}</a>` : '';
  const statusText = product => published(product)
    ? 'Disponible'
    : product.status === 'upcoming' ? 'En desarrollo' : 'Pendiente de publicación';
  const meta = product => `<div class="meta">
    <span class="status${published(product) ? ' available' : ''}">${statusText(product)}</span>
    ${product.version ? `<span>v${e(product.version)}</span>` : ''}
    ${product.platform ? `<span>${e(product.platform)}</span>` : ''}
  </div>`;
  const icon = (product, className = 'catalog-icon') => product.icon
    ? `<img class="${className}" src="${e(product.icon)}" alt="" width="62" height="62">`
    : product.symbol ? `<span class="code" aria-hidden="true">${e(product.symbol)}</span>` : '';
  const tags = product => [product.distribution, ...(product.tags || [])].filter(Boolean);
  const tagList = product => {
    const labels = tags(product);
    return labels.length
      ? `<div class="tags">${labels.map(tag => `<span>${e(tag)}</span>`).join('')}</div>`
      : '';
  };
  const capture = ({ src, alt }) => `<figure>
    <a class="screen-link" href="${e(src)}" aria-label="Ampliar captura: ${e(alt)}">
      <img class="screen" src="${e(src)}" alt="${e(alt)}" loading="lazy">
    </a><figcaption class="caption">${e(alt)}</figcaption>
  </figure>`;
  const actions = product => `<div class="actions">
    ${download(product)
      ? button(download(product), 'Descargar ZIP')
      : `<span class="btn disabled" aria-disabled="true">Descargar ZIP</span>`}
    ${button(detailsUrl(product), 'Ver ficha', true)}
  </div>`;
  const card = product => `<article class="card${product.screenshots?.[0] ? ' catalog-card' : ''}" data-product="${e(product.id)}">
    <div class="card-content"><div class="card-heading">${icon(product)}<div>
      ${meta(product)}<h3>${product.status === 'upcoming' ? e(product.name) : `<a href="${e(detailsUrl(product))}">${e(product.name)}</a>`}</h3>
    </div></div>
    ${product.motto ? `<p class="product-motto">${e(product.motto)}</p>` : ''}
    <p>${e(product.description)}</p>
    ${product.category ? `<p class="card-category">${e(product.category)}</p>` : ''}
    ${tagList(product)}
    ${product.status !== 'upcoming' ? actions(product) : ''}</div>
    ${product.screenshots?.[0] ? capture(product.screenshots[0]) : ''}
  </article>`;

  function spotlight(product) {
    const screenshot = product.screenshots?.[0];
    return `<article class="product" data-product="${e(product.id)}">
      <div>
        <div class="product-id">${icon(product, 'app-icon')}<div>
          ${meta(product)}<h3>${e(product.name)}</h3>
        </div></div>
        ${product.motto ? `<p class="product-motto">${e(product.motto)}</p>` : ''}
        <p>${e(product.description)}</p>
        ${tagList(product)}
        <ul class="feature-list">${(product.features || []).map(([title]) => `<li>${e(title)}</li>`).join('')}</ul>
        ${actions(product)}
        ${download(product) && product.size ? `<p class="release-note">${e(product.size)} · ZIP portable</p>` : ''}
      </div>
      ${screenshot ? capture(screenshot) : ''}
    </article>`;
  }

  function renderDetails(container) {
    const id = new URLSearchParams(location.search).get('app');
    const product = items.find(item => item.id === id);
    if (!product) {
      container.innerHTML = '<h1>Programa no encontrado</h1><a class="text-link" href="index.html#catalogo">Volver al catálogo</a>';
      return;
    }
    document.title = `${product.name} | TitanKode Labs`;
    const zip = download(product);
    const links = published(product) ? [...(product.links || [])] : [];
    if (product.release?.verified === true && zip && product.release.github) {
      links.unshift(['GitHub Releases', product.release.github]);
    }
    const features = (product.features || []).map(([title, description]) =>
      `<div><h3>${e(title)}</h3>${description ? `<p>${e(description)}</p>` : ''}</div>`).join('');
    const screenshots = (product.screenshots || []).map(capture).join('');
    const changes = (product.changes || []).map(({ version, notes }) =>
      `<div class="info"><h3>v${e(version)}</h3><ul>${notes.map(note => `<li>${e(note)}</li>`).join('')}</ul></div>`).join('');
    const licenseInfo = [
      tagList(product),
      links.length ? `<ul>${links.map(([label, url]) => `<li><a href="${e(url)}">${e(label)}</a></li>`).join('')}</ul>` : ''
    ].filter(Boolean).join('');
    container.innerHTML = `
      <p><a class="text-link" href="index.html#catalogo">Volver al catálogo</a></p>
      <div class="product-id">${icon(product, 'app-icon')}<div>
        ${meta(product)}<h1>${e(product.name)}</h1>
      </div></div>
      <div class="detail-intro">
        ${product.motto ? `<p class="product-motto">${e(product.motto)}</p>` : ''}
        <p>${e(product.description)}</p>
        <div class="actions">
          ${zip ? button(zip, 'Descargar ZIP') : '<span class="btn disabled" aria-disabled="true">Descargar ZIP</span>'}
        </div>
      </div>
      ${features ? `<section class="detail-section"><h2>Características</h2><div class="features">${features}</div></section>` : ''}
      ${screenshots ? `<section class="detail-section"><h2>Capturas</h2><div class="gallery">${screenshots}</div></section>` : ''}
      ${product.setup || product.requirements?.length || changes ? `<section class="detail-section"><h2>Instalación y requisitos</h2>
        ${product.setup || product.requirements?.length ? `<div class="info">
          ${product.setup ? `<p>${e(product.setup)}</p>` : ''}
          ${product.requirements?.length ? `<ul>${product.requirements.map(text => `<li>${e(text)}</li>`).join('')}</ul>` : ''}
        </div>` : ''}
        ${changes ? `<div class="change-history"><h3>Historial de cambios</h3><div class="details-grid">${changes}</div></div>` : ''}
      </section>` : ''}
      ${licenseInfo ? `<section class="detail-section"><h2>Licencia y enlaces</h2><div class="info">${licenseInfo}</div></section>` : ''}`;
  }

  const details = document.getElementById('product-detail');
  if (details) {
    renderDetails(details);
    return;
  }
  const available = items.filter(published).sort((a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name, 'es'));
  const stagedFeatured = items.find(product => product.featured && product.status === 'staged');
  const current = stagedFeatured &&
    (!available[0] || !stagedFeatured.featuredThrough || available[0].date <= stagedFeatured.featuredThrough)
      ? stagedFeatured : available[0];
  if (current) {
    document.getElementById('featured').innerHTML = spotlight(current);
  } else {
    document.getElementById('destacado').hidden = true;
    document.querySelector('nav a[href="#destacado"]')?.setAttribute('hidden', '');
  }
  const catalog = items.filter(product => published(product) || product.status === 'staged')
    .sort((a, b) =>
      Number(b.id === current?.id) - Number(a.id === current?.id) ||
      Number(b.status === 'staged') - Number(a.status === 'staged') ||
      (b.date || '').localeCompare(a.date || '') ||
      a.name.localeCompare(b.name, 'es'));
  document.getElementById('catalog').innerHTML =
    catalog.map(card).join('') || '<p class="sub">Todavía no hay lanzamientos publicados.</p>';

  const upcoming = items.filter(product => product.status === 'upcoming');
  const upcomingGrid = document.getElementById('upcoming');
  upcomingGrid.innerHTML = upcoming.map(card).join('');
  upcomingGrid.hidden = upcoming.length === 0;
  if (!upcoming.length) {
    document.getElementById('proximamente').hidden = true;
    for (const link of document.querySelectorAll('a[href="#proximamente"]')) link.hidden = true;
  }
})();
