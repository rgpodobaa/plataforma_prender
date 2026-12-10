/**
 * MÓDULO CATÁLOGO Y FILTROS
 * Renderiza dinámicamente las tarjetas de emprendimientos,
 * genera botones de categorías y filtra en tiempo real.
 */

import { emprendimientos } from '../data/emprendimientos.js';
import { openModal } from './modal.js';

function normalizeText(value) {
  return (value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function escapeXml(value) {
  return String(value || '').replace(/[<>&"']/g, (character) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    '"': '&quot;',
    "'": '&apos;'
  })[character]);
}

// Generador de imagen placeholder SVG si la foto aún no fue tomada/subida
function getPlaceholderImage(text, category) {
  const bgColors = {
    'Diseño': '#734c7c',
    'Textil': '#66426a',
    'Artesanía': '#8c5a8e',
    'Servicios': '#523354',
    'Gastronomía': '#b45309'
  };
  const bg = bgColors[category] || '#734c7c';
  const safeText = escapeXml(text);
  const titleFontSize = safeText.length > 22 ? 20 : 26;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="100%" height="100%" fill="${bg}"/><text x="50%" y="44%" font-family="sans-serif" font-size="${titleFontSize}" font-weight="bold" fill="#fffaf5" text-anchor="middle" dominant-baseline="middle">${safeText}</text><text x="50%" y="59%" font-family="sans-serif" font-size="15" fill="#fee1c7" text-anchor="middle" dominant-baseline="middle">PRENDÉ • CFP 408</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function initCatalogo() {
  const gridContainer = document.getElementById('catalogo-grid');
  const filtersContainer = document.getElementById('catalogo-filters');
  const searchInput = document.getElementById('catalogo-search');

  if (!gridContainer) return;

  let activeCategory = 'Todos';
  let searchTerm = '';

  // 1. Obtener lista única de categorías y sincronizar métricas del Hero
  const categories = ['Todos', ...new Set(emprendimientos.map(item => item.categoria))];
  const statEmprendimientos = document.getElementById('stat-emprendimientos');
  const statRubros = document.getElementById('stat-rubros');

  if (statEmprendimientos) {
    statEmprendimientos.textContent = `+${emprendimientos.length}`;
  }
  if (statRubros) {
    statRubros.textContent = String(categories.length - 1);
  }

  // 2. Renderizar botones de filtro
  if (filtersContainer) {
    filtersContainer.innerHTML = categories.map(cat => {
      const isActive = cat === 'Todos';
      return `
        <button 
          type="button" 
          class="catalogo__filter-btn ${isActive ? 'catalogo__filter-btn--active' : ''}" 
          data-category="${escapeXml(cat)}"
          aria-pressed="${isActive}">
          ${escapeXml(cat)}
        </button>
      `;
    }).join('');

    filtersContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.catalogo__filter-btn');
      if (!btn) return;

      filtersContainer.querySelectorAll('.catalogo__filter-btn').forEach(b => {
        const isSelected = b === btn;
        b.classList.toggle('catalogo__filter-btn--active', isSelected);
        b.setAttribute('aria-pressed', String(isSelected));
      });

      activeCategory = btn.dataset.category;
      applyFilters();
    });
  }

  // 3. Escuchar búsqueda en tiempo real
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.trim();
      applyFilters();
    });
  }

  // 4. Filtrar y renderizar (insensible a tildes y mayúsculas)
  function applyFilters() {
    const normalizedSearch = normalizeText(searchTerm);
    const filtered = emprendimientos.filter(item => {
      const matchCategory = (activeCategory === 'Todos') || (item.categoria === activeCategory);
      if (!normalizedSearch) return matchCategory;

      const matchSearch =
        normalizeText(item.nombre).includes(normalizedSearch) ||
        normalizeText(item.descripcionCorta).includes(normalizedSearch) ||
        normalizeText(item.descripcionLarga).includes(normalizedSearch) ||
        normalizeText(item.emprendedor).includes(normalizedSearch) ||
        normalizeText(item.categoria).includes(normalizedSearch);

      return matchCategory && matchSearch;
    });

    renderCards(filtered);
  }

  // 5. Generar HTML de las tarjetas
  function renderCards(items) {
    if (items.length === 0) {
      gridContainer.innerHTML = `
        <div class="catalogo__empty">
          <p>🔍 No se encontraron emprendimientos que coincidan con tu búsqueda.</p>
        </div>
      `;
      return;
    }

    gridContainer.innerHTML = items.map(item => {
      const placeholder = getPlaceholderImage(item.nombre, item.categoria);
      const hasPhoto = Boolean(item.fotoPrincipal && item.fotoPrincipal.trim());
      const imgSrc = hasPhoto ? escapeXml(item.fotoPrincipal) : placeholder;
      const fallbackAttr = hasPhoto ? `data-fallback="${placeholder}"` : '';
      const authorHtml = item.emprendedor
        ? `<p class="catalogo__card-author">Por ${escapeXml(item.emprendedor)}</p>`
        : '';

      return `
        <article class="catalogo__card" data-id="${escapeXml(item.id)}">
          <div class="catalogo__card-header">
            <img 
              src="${imgSrc}" 
              alt="${escapeXml(item.nombre)} - ${escapeXml(item.categoria)}" 
              class="catalogo__card-img"
              loading="lazy"
              ${fallbackAttr}
            >
            <span class="catalogo__card-category">${escapeXml(item.categoria)}</span>
          </div>
          <div class="catalogo__card-body">
            <h3 class="catalogo__card-title">${escapeXml(item.nombre)}</h3>
            ${authorHtml}
            <p class="catalogo__card-desc">${escapeXml(item.descripcionCorta)}</p>
            <div class="catalogo__card-footer">
              <button type="button" class="btn btn--primary catalogo__card-btn js-open-modal" data-id="${escapeXml(item.id)}">
                Ver Detalles y Contacto
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Fallback por JS para evitar comillas sin escapar en HTML inline
    gridContainer.querySelectorAll('img[data-fallback]').forEach(img => {
      img.addEventListener('error', () => {
        if (img.dataset.fallback) {
          img.src = img.dataset.fallback;
          img.removeAttribute('data-fallback');
        }
      }, { once: true });
    });

    // Asignar eventos de apertura de modal a los botones
    gridContainer.querySelectorAll('.js-open-modal').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const selected = emprendimientos.find(e => e.id === id);
        if (selected) {
          openModal(selected);
        }
      });
    });
  }

  // Render inicial
  renderCards(emprendimientos);
}
