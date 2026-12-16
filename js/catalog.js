(() => {
  'use strict';
  const items = window.TK_SOFTWARE || [];
  const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const e = escape;
  const available = items.filter(x => x.status === 'available').sort((a,b) => b.date.localeCompare(a.date));
  const upcoming = items.filter(x => x.status === 'upcoming');
  const button = (url, label, secondary=false) => `<a class="btn${secondary?' secondary':''}" href="${e(url)}">${e(label)}</a>`;
  const icon = x => x.icon ? `<img class="catalog-icon" src="${e(x.icon)}" alt="" loading="lazy">` : `<div class="code" aria-hidden="true">${e(x.symbol || 'TK')}</div>`;
  const featured = available[0];
  if (featured) {
    const x = featured;
    document.getElementById('featured').innerHTML = `<article class="product" id="${e(x.id)}"><div class="product-info"><img class="app-icon" src="${e(x.icon)}" alt=""><div class="eyebrow">${e(x.category)}</div><h3>${e(x.name)}</h3><p class="product-motto">${e(x.motto)}</p><p>${e(x.description)}</p><div class="tags"><span class="available">Disponible</span><span>v${e(x.version)}</span><span>Gratuito</span><span>Sin publicidad</span><span>Procesamiento local</span></div><div class="actions">${button(x.download,'Descargar gratis')}${button(x.repo,'Ver en GitHub',true)}</div><p class="release-note">${e(x.size)} · Windows x64 · ZIP portable</p></div><div><img class="screen" src="${e(x.image)}" alt="Captura del programa"><p class="caption">Captura real de la aplicación.</p></div></article><div class="features">${(x.features||[]).map(([title,desc])=>`<div><h3>${e(title)}</h3><p>${e(desc)}</p></div>`).join('')}</div><details class="setup"><summary>Instalación, requisitos y licencias</summary><p>${e(x.setup)}</p><p>Windows 10 y 11 x64 (plataformas objetivo). El ejecutable sin firma puede mostrar avisos de reputación de Windows.</p><p><a href="${e(x.repo)}/releases/latest">Versiones y archivos de verificación</a> · <a href="${e(x.repo)}/blob/main/LICENSE.txt">Licencia de uso</a> · <a href="${e(x.repo)}/blob/main/SOURCES.md">Fuentes de terceros</a> · <a href="${e(x.repo)}/blob/main/THIRD_PARTY_NOTICES.md">Avisos de terceros</a></p></details>`;
  } else document.getElementById('destacado').hidden = true;
  document.getElementById('catalog').innerHTML = available.map(x => `<article class="card">${icon(x)}<div class="meta"><span class="status available">Disponible</span><span>v${e(x.version)}</span></div><div class="eyebrow">${e(x.category)}</div><h3>${e(x.name)}</h3><p>${e(x.description)}</p><div class="actions">${button(x.download,'Descargar')}${button(x.repo,'Detalles',true)}</div></article>`).join('') || '<p class="empty">Todavía no hay lanzamientos publicados.</p>';
  document.getElementById('upcoming').innerHTML = upcoming.map(x => `<article class="card upcoming-card">${icon(x)}<div class="meta"><span class="status">En desarrollo</span></div><div class="eyebrow">${e(x.category)}</div><h3>${e(x.name)}</h3><p>${e(x.description)}</p></article>`).join('');
  if (!upcoming.length) document.getElementById('proximamente').hidden = true;
})();
