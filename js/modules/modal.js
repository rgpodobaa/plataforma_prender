/**
 * MÓDULO MODAL DETALLE DE EMPRENDIMIENTO
 * Gestiona la apertura, inyección dinámica de fotos e información,
 * enlaces directos a WhatsApp / Instagram, accesibilidad y cierre.
 */

let lastFocusedElement = null;

// Placeholder para fotos de galería en caso de no existir aún
function getGalleryPlaceholder(text) {
  const escapedText = String(text || '').replace(/[<>&"']/g, (character) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    '"': '&quot;',
    "'": '&apos;'
  })[character]);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450"><rect width="100%" height="100%" fill="#f2eaf3"/><text x="50%" y="45%" font-family="sans-serif" font-size="22" font-weight="bold" fill="#66426a" text-anchor="middle" dominant-baseline="middle">${escapedText}</text><text x="50%" y="58%" font-family="sans-serif" font-size="14" fill="#736878" text-anchor="middle" dominant-baseline="middle">Imagen próximamente • PRENDÉ</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function getFocusableElements(container) {
  if (!container) return [];
  const selector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  return Array.from(container.querySelectorAll(selector)).filter((el) => {
    if (el.closest('[hidden]')) return false;
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  });
}

export function openModal(item) {
  const modal = document.getElementById('modal-detalle');
  if (!modal) return;

  modal.dataset.itemId = item.id;
  lastFocusedElement = document.activeElement;

  // Referencias a elementos dentro del modal
  const titleEl = modal.querySelector('.modal__title');
  const catEl = modal.querySelector('.modal__category');
  const metaEl = modal.querySelector('.modal__meta');
  const entrepreneurEl = modal.querySelector('.modal__entrepreneur');
  const descEl = modal.querySelector('.modal__desc');
  const mainImgEl = modal.querySelector('.modal__main-image');
  const thumbsContainer = modal.querySelector('.modal__thumbs');
  const actionsEl = modal.querySelector('.modal__actions');
  const whatsappBtn = modal.querySelector('.modal__btn-whatsapp');
  const instagramBtn = modal.querySelector('.modal__btn-instagram');
  const closeBtn = modal.querySelector('.modal__close');

  // Inyección de textos
  if (titleEl) titleEl.textContent = item.nombre;
  if (catEl) catEl.textContent = item.categoria;

  const hasEntrepreneur = Boolean(item.emprendedor && item.emprendedor.trim());
  if (entrepreneurEl) {
    entrepreneurEl.textContent = hasEntrepreneur ? `Emprendedor/a: ${item.emprendedor}` : '';
  }
  if (metaEl) {
    metaEl.hidden = !hasEntrepreneur;
    metaEl.style.display = hasEntrepreneur ? '' : 'none';
  }

  if (descEl) {
    descEl.textContent = item.descripcionLarga;
    descEl.scrollTop = 0;
  }

  // Lista unificada de fotos válidas (principal + galería)
  const validPhotos = [item.fotoPrincipal, ...(item.galeria || [])]
    .map(src => (src || '').trim())
    .filter(Boolean);

  // Configurar imagen principal
  if (mainImgEl) {
    const mainPlaceholder = getGalleryPlaceholder(item.nombre);
    mainImgEl.onerror = null;
    if (validPhotos.length === 0) {
      mainImgEl.src = mainPlaceholder;
    } else {
      mainImgEl.onerror = () => {
        mainImgEl.onerror = null;
        mainImgEl.src = mainPlaceholder;
      };
      mainImgEl.src = validPhotos[0];
    }
    mainImgEl.alt = `${item.nombre} - Foto de producto`;
  }

  // Configurar miniaturas accesibles por teclado (ocultas si solo hay 0 o 1 imagen)
  if (thumbsContainer) {
    thumbsContainer.innerHTML = '';
    if (validPhotos.length <= 1) {
      thumbsContainer.hidden = true;
    } else {
      thumbsContainer.hidden = false;
      validPhotos.forEach((photoSrc, idx) => {
        const thumbPlaceholder = getGalleryPlaceholder(item.nombre);
        const thumbBtn = document.createElement('button');
        thumbBtn.type = 'button';
        thumbBtn.className = `modal__thumb-btn ${idx === 0 ? 'modal__thumb-btn--active' : ''}`;
        thumbBtn.setAttribute('aria-label', `Ver foto ${idx + 1} de ${item.nombre}`);
        if (idx === 0) {
          thumbBtn.setAttribute('aria-current', 'true');
        }

        const thumbImg = document.createElement('img');
        thumbImg.src = photoSrc;
        thumbImg.alt = `Miniatura ${idx + 1} de ${item.nombre}`;
        thumbImg.className = 'modal__thumb';
        thumbImg.addEventListener('error', () => {
          thumbImg.src = thumbPlaceholder;
        }, { once: true });

        thumbBtn.addEventListener('click', () => {
          thumbsContainer.querySelectorAll('.modal__thumb-btn').forEach(btn => {
            btn.classList.remove('modal__thumb-btn--active');
            btn.removeAttribute('aria-current');
          });
          thumbBtn.classList.add('modal__thumb-btn--active');
          thumbBtn.setAttribute('aria-current', 'true');
          if (mainImgEl) {
            mainImgEl.onerror = () => {
              mainImgEl.onerror = null;
              mainImgEl.src = thumbPlaceholder;
            };
            mainImgEl.src = photoSrc;
          }
        });

        thumbBtn.appendChild(thumbImg);
        thumbsContainer.appendChild(thumbBtn);
      });
    }
  }

  // Enlaces de contacto
  const hasWhatsapp = Boolean(item.redes && item.redes.whatsapp);
  const hasInstagram = Boolean(item.redes && item.redes.instagram);

  if (whatsappBtn) {
    if (hasWhatsapp) {
      const saludo = hasEntrepreneur ? `¡Hola ${item.emprendedor}!` : '¡Hola!';
      const msg = encodeURIComponent(`${saludo} Vi tu emprendimiento "${item.nombre}" en la plataforma PRENDÉ del CFP408 y me gustaría hacerte una consulta.`);
      whatsappBtn.href = `https://wa.me/${item.redes.whatsapp}?text=${msg}`;
      whatsappBtn.style.display = 'inline-flex';
    } else {
      whatsappBtn.removeAttribute('href');
      whatsappBtn.style.display = 'none';
    }
  }

  if (instagramBtn) {
    if (hasInstagram) {
      instagramBtn.href = `https://instagram.com/${item.redes.instagram}`;
      instagramBtn.style.display = 'inline-flex';
    } else {
      instagramBtn.removeAttribute('href');
      instagramBtn.style.display = 'none';
    }
  }

  if (actionsEl) {
    const hasAnyContact = hasWhatsapp || hasInstagram;
    actionsEl.hidden = !hasAnyContact;
    actionsEl.style.display = hasAnyContact ? '' : 'none';
  }

  // Mostrar modal, actualizar ARIA y enfocar botón de cierre
  modal.classList.add('modal--active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (closeBtn) closeBtn.focus();
}

export function closeModal() {
  const modal = document.getElementById('modal-detalle');
  if (!modal) return;
  modal.classList.remove('modal--active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

export function initModal() {
  const modal = document.getElementById('modal-detalle');
  if (!modal) return;

  const modalContent = modal.querySelector('.modal__content');
  const closeBtn = modal.querySelector('.modal__close');
  const backdrop = modal.querySelector('.modal__backdrop');

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  // Cerrar con Escape y mantener el foco atrapado dentro del modal con Tab
  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('modal--active')) return;

    if (e.key === 'Escape') {
      closeModal();
      return;
    }

    if (e.key === 'Tab') {
      const focusables = getFocusableElements(modalContent);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (modalContent && !modalContent.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}
