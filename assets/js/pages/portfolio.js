/**
 * portfolio.js — portfolio.html
 *
 * Rebuilt from the original inline script with one structural change:
 * every interactive element used an inline `onclick="..."` attribute
 * (openLightbox, switchMain, switchSub, toggleMenu, lbNav, ...). These
 * are now `data-action` attributes handled by a single delegated click
 * listener. Same triggers, same behavior — but this file no longer
 * needs `script-src 'unsafe-inline'` in the CSP, and the gallery/tab
 * logic is no longer split across dozens of duplicated attribute
 * strings in the HTML.
 */

import { initSiteChrome } from '../core/site-chrome.js';
import { initReveal, triggerReveal } from '../core/reveal.js';

/** @type {Record<string, string[]>} gallery id -> ordered image paths */
const galleries = {
  'infantil-yulieth': [
    'img/infantil/yulieth/CMG_9684.webp', 'img/infantil/yulieth/CMG_9701.webp', 'img/infantil/yulieth/CMG_9704.webp',
    'img/infantil/yulieth/CMG_9711.webp', 'img/infantil/yulieth/CMG_9717.webp', 'img/infantil/yulieth/CMG_9738.webp',
    'img/infantil/yulieth/CMG_9744.webp', 'img/infantil/yulieth/CMG_9752.webp', 'img/infantil/yulieth/CMG_9782.webp',
    'img/infantil/yulieth/CMG_9813.webp',
  ],
  'infantil-pablo': [
    'img/infantil/pablo/pablo-01.webp',
    'img/infantil/pablo/pablo-02.webp',
    'img/infantil/pablo/pablo-03.webp',
    'img/infantil/pablo/pablo-04.webp',
    'img/infantil/pablo/pablo-05.webp',
    'img/infantil/pablo/pablo-06.webp',
    'img/infantil/pablo/pablo-07.webp',
    'img/infantil/pablo/pablo-08.webp',
    'img/infantil/pablo/pablo-09.webp',
    'img/infantil/pablo/pablo-10.webp',
  ],
  'infantil-emma': [
    'img/infantil/emma/emma-01.webp',
    'img/infantil/emma/emma-02.webp',
    'img/infantil/emma/emma-03.webp',
    'img/infantil/emma/emma-04.webp',
    'img/infantil/emma/emma-05.webp',
    'img/infantil/emma/emma-06.webp',
    'img/infantil/emma/emma-07.webp',
    'img/infantil/emma/emma-08.webp',
    'img/infantil/emma/emma-09.webp',
    'img/infantil/emma/emma-10.webp',
  ],
  'infantil-zadkiel': [
    'img/infantil/zadkiel/zadkiel-01.webp',
    'img/infantil/zadkiel/zadkiel-02.webp',
    'img/infantil/zadkiel/zadkiel-03.webp',
    'img/infantil/zadkiel/zadkiel-04.webp',
    'img/infantil/zadkiel/zadkiel-05.webp',
    'img/infantil/zadkiel/zadkiel-06.webp',
    'img/infantil/zadkiel/zadkiel-07.webp',
    'img/infantil/zadkiel/zadkiel-08.webp',
    'img/infantil/zadkiel/zadkiel-09.webp',
    'img/infantil/zadkiel/zadkiel-10.webp',
  ],
  'empresas-clausura-gdv': [
    'img/empresas/clausura-gdv-2026/GDV_2171.webp',
    'img/empresas/clausura-gdv-2026/GDV_2112.webp',
    'img/empresas/clausura-gdv-2026/GDV_2119.webp',
    'img/empresas/clausura-gdv-2026/GDV_2121.webp',
    'img/empresas/clausura-gdv-2026/GDV_2127.webp',
    'img/empresas/clausura-gdv-2026/GDV_2132.webp',
    'img/empresas/clausura-gdv-2026/GDV_2137.webp',
    'img/empresas/clausura-gdv-2026/GDV_2139.webp',
    'img/empresas/clausura-gdv-2026/GDV_2145.webp',
    'img/empresas/clausura-gdv-2026/GDV_2150.webp',
    'img/empresas/clausura-gdv-2026/GDV_2155.webp',
    'img/empresas/clausura-gdv-2026/GDV_2160.webp',
    'img/empresas/clausura-gdv-2026/GDV_2163.webp',
    'img/empresas/clausura-gdv-2026/GDV_2167.webp',
    'img/empresas/clausura-gdv-2026/GDV_2176.webp',
    'img/empresas/clausura-gdv-2026/GDV_2183.webp',
    'img/empresas/clausura-gdv-2026/GDV_2187.webp',
  ],
  'empresas-roger-molinas': [
    'img/empresas/roger-molinas/CMG_9445.webp', 'img/empresas/roger-molinas/CMG_9447.webp', 'img/empresas/roger-molinas/CMG_9452.webp',
    'img/empresas/roger-molinas/CMG_9455.webp', 'img/empresas/roger-molinas/CMG_9459.webp', 'img/empresas/roger-molinas/CMG_9466.webp',
    'img/empresas/roger-molinas/CMG_9481.webp', 'img/empresas/roger-molinas/CMG_9486.webp', 'img/empresas/roger-molinas/CMG_9508.webp',
    'img/empresas/roger-molinas/CMG_9517.webp',
  ],
  'empresas-neolife': [
    'img/empresas/neolife/CMG_7317.webp', 'img/empresas/neolife/CMG_7323.webp', 'img/empresas/neolife/CMG_7325.webp',
    'img/empresas/neolife/CMG_7327.webp', 'img/empresas/neolife/CMG_7329.webp', 'img/empresas/neolife/CMG_7331.webp',
    'img/empresas/neolife/CMG_7333.webp', 'img/empresas/neolife/CMG_7335.webp', 'img/empresas/neolife/CMG_7338.webp',
    'img/empresas/neolife/CMG_7340.webp',
  ],
  'empresas-mirian': [
    'img/empresas/mirian/CMG_7191.webp',
    'img/empresas/mirian/CMG_7193.webp',
    'img/empresas/mirian/CMG_7196.webp',
    'img/empresas/mirian/CMG_7198.webp',
    'img/empresas/mirian/CMG_7203.webp',
    'img/empresas/mirian/CMG_7206.webp',
    'img/empresas/mirian/CMG_7208.webp',
    'img/empresas/mirian/CMG_7212.webp',
    'img/empresas/mirian/CMG_7215.webp',
    'img/empresas/mirian/CMG_7220.webp',
    'img/empresas/mirian/CMG_7222.webp',
    'img/empresas/mirian/CMG_7226.webp',
    'img/empresas/mirian/CMG_7229.webp',
    'img/empresas/mirian/CMG_7232.webp',
  ],
  'bautismo-arantza': [
    'img/bautismo/arantza/CMG_3311.webp', 'img/bautismo/arantza/CMG_3316.webp', 'img/bautismo/arantza/CMG_3320.webp',
    'img/bautismo/arantza/CMG_3324.webp', 'img/bautismo/arantza/CMG_3326.webp', 'img/bautismo/arantza/CMG_3327.webp',
    'img/bautismo/arantza/CMG_3332.webp', 'img/bautismo/arantza/CMG_3336.webp', 'img/bautismo/arantza/CMG_3344.webp',
    'img/bautismo/arantza/CMG_3390.webp',
  ],
  'bautismo-bautista': [
    'img/bautismo/bautista/bautista-01.webp', 'img/bautismo/bautista/bautista-02.webp', 'img/bautismo/bautista/bautista-03.webp',
    'img/bautismo/bautista/bautista-04.webp', 'img/bautismo/bautista/bautista-05.webp', 'img/bautismo/bautista/bautista-06.webp',
    'img/bautismo/bautista/bautista-07.webp', 'img/bautismo/bautista/bautista-08.webp', 'img/bautismo/bautista/bautista-09.webp',
    'img/bautismo/bautista/bautista-10.webp',
  ],
  'quince-giannina-prexv': [
    'img/quince/giannina/giannina-prexv-01.webp', 'img/quince/giannina/giannina-prexv-02.webp', 'img/quince/giannina/giannina-prexv-03.webp',
    'img/quince/giannina/giannina-prexv-04.webp', 'img/quince/giannina/giannina-prexv-05.webp', 'img/quince/giannina/giannina-prexv-06.webp',
    'img/quince/giannina/giannina-prexv-07.webp', 'img/quince/giannina/giannina-prexv-08.webp', 'img/quince/giannina/giannina-prexv-09.webp',
    'img/quince/giannina/giannina-prexv-10.webp',
  ],
  'quince-paula-prexv': [
    'img/quince/paula/paula-prexv-01.webp', 'img/quince/paula/paula-prexv-02.webp', 'img/quince/paula/paula-prexv-03.webp',
    'img/quince/paula/paula-prexv-04.webp', 'img/quince/paula/paula-prexv-05.webp', 'img/quince/paula/paula-prexv-06.webp',
    'img/quince/paula/paula-prexv-07.webp', 'img/quince/paula/paula-prexv-08.webp', 'img/quince/paula/paula-prexv-09.webp',
    'img/quince/paula/paula-prexv-10.webp',
  ],
  'quince-jimena-prexv': [
    'img/quince/jimena/prexv/CMG_7760.webp', 'img/quince/jimena/prexv/CMG_7844.webp', 'img/quince/jimena/prexv/CMG_7869.webp',
    'img/quince/jimena/prexv/CMG_7881.webp', 'img/quince/jimena/prexv/CMG_7901.webp', 'img/quince/jimena/prexv/CMG_7910.webp',
    'img/quince/jimena/prexv/CMG_7942.webp', 'img/quince/jimena/prexv/CMG_7956.webp', 'img/quince/jimena/prexv/CMG_7974.webp',
    'img/quince/jimena/prexv/CMG_7990.webp',
  ],
  'quince-jimena-fiesta': [
    'img/quince/jimena/fiesta/CMG_8056.webp', 'img/quince/jimena/fiesta/CMG_8061.webp', 'img/quince/jimena/fiesta/CMG_8188.webp',
    'img/quince/jimena/fiesta/CMG_8193.webp', 'img/quince/jimena/fiesta/CMG_8195.webp', 'img/quince/jimena/fiesta/CMG_8203.webp',
    'img/quince/jimena/fiesta/CMG_8209.webp', 'img/quince/jimena/fiesta/CMG_8220.webp', 'img/quince/jimena/fiesta/CMG_8230.webp',
    'img/quince/jimena/fiesta/CMG_8243.webp',
  ],
  'quince-kevin': [
    'img/quince/julieta/CMG_7295.webp', 'img/quince/julieta/CMG_7326.webp', 'img/quince/julieta/CMG_7342.webp',
    'img/quince/julieta/CMG_7344.webp', 'img/quince/julieta/CMG_7359.webp', 'img/quince/julieta/CMG_7371.webp',
    'img/quince/julieta/CMG_7378.webp', 'img/quince/julieta/CMG_7385.webp', 'img/quince/julieta/CMG_7409.webp',
    'img/quince/julieta/CMG_7417.webp',
    'img/quince/julieta/kevin-11.webp', 'img/quince/julieta/kevin-12.webp', 'img/quince/julieta/kevin-13.webp',
    'img/quince/julieta/kevin-14.webp', 'img/quince/julieta/kevin-15.webp', 'img/quince/julieta/kevin-16.webp',
    'img/quince/julieta/kevin-17.webp',
  ],
  'quince-danny-bravo': [
    'img/quince/danny-bravo/danny-bravo-01.webp', 'img/quince/danny-bravo/danny-bravo-02.webp', 'img/quince/danny-bravo/danny-bravo-03.webp',
    'img/quince/danny-bravo/danny-bravo-04.webp', 'img/quince/danny-bravo/danny-bravo-05.webp', 'img/quince/danny-bravo/danny-bravo-06.webp',
    'img/quince/danny-bravo/danny-bravo-07.webp', 'img/quince/danny-bravo/danny-bravo-08.webp', 'img/quince/danny-bravo/danny-bravo-09.webp',
    'img/quince/danny-bravo/danny-bravo-10.webp', 'img/quince/danny-bravo/danny-bravo-11.webp',
    'img/quince/danny-bravo/danny-bravo-12.webp', 'img/quince/danny-bravo/danny-bravo-13.webp', 'img/quince/danny-bravo/danny-bravo-14.webp',
    'img/quince/danny-bravo/danny-bravo-15.webp', 'img/quince/danny-bravo/danny-bravo-16.webp', 'img/quince/danny-bravo/danny-bravo-17.webp',
    'img/quince/danny-bravo/danny-bravo-18.webp', 'img/quince/danny-bravo/danny-bravo-19.webp', 'img/quince/danny-bravo/danny-bravo-20.webp',
    'img/quince/danny-bravo/danny-bravo-21.webp',
  ],
  'bodas-jimmy': [
    'img/bodas/boda-jimmy/boda-jimmy-01.webp', 'img/bodas/boda-jimmy/boda-jimmy-02.webp', 'img/bodas/boda-jimmy/boda-jimmy-03.webp',
    'img/bodas/boda-jimmy/boda-jimmy-04.webp', 'img/bodas/boda-jimmy/boda-jimmy-05.webp', 'img/bodas/boda-jimmy/boda-jimmy-06.webp',
    'img/bodas/boda-jimmy/boda-jimmy-07.webp', 'img/bodas/boda-jimmy/boda-jimmy-08.webp', 'img/bodas/boda-jimmy/boda-jimmy-09.webp',
    'img/bodas/boda-jimmy/boda-jimmy-10.webp',
  ],
  'bodas-marcos-mariela': [
    'img/bodas/boda-marcos-mariela/boda-marcos-mariela-01.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-02.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-03.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-04.webp',
    'img/bodas/boda-marcos-mariela/boda-marcos-mariela-05.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-06.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-07.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-08.webp',
    'img/bodas/boda-marcos-mariela/boda-marcos-mariela-09.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-10.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-11.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-12.webp',
    'img/bodas/boda-marcos-mariela/boda-marcos-mariela-13.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-14.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-15.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-16.webp',
    'img/bodas/boda-marcos-mariela/boda-marcos-mariela-17.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-18.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-19.webp', 'img/bodas/boda-marcos-mariela/boda-marcos-mariela-20.webp',
  ],
  'bodas-ana-nelson': [
    'img/bodas/boda-ana-nelson/boda-ana-nelson-01.webp', 'img/bodas/boda-ana-nelson/boda-ana-nelson-02.webp', 'img/bodas/boda-ana-nelson/boda-ana-nelson-03.webp', 'img/bodas/boda-ana-nelson/boda-ana-nelson-04.webp', 'img/bodas/boda-ana-nelson/boda-ana-nelson-05.webp',
    'img/bodas/boda-ana-nelson/boda-ana-nelson-06.webp', 'img/bodas/boda-ana-nelson/boda-ana-nelson-07.webp', 'img/bodas/boda-ana-nelson/boda-ana-nelson-08.webp', 'img/bodas/boda-ana-nelson/boda-ana-nelson-09.webp', 'img/bodas/boda-ana-nelson/boda-ana-nelson-10.webp',
  ],
  'bodas-thomas-cinthya': [
    'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-01.webp', 'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-02.webp', 'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-03.webp',
    'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-04.webp', 'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-05.webp', 'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-06.webp',
    'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-07.webp', 'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-08.webp', 'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-09.webp',
    'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-10.webp',
    'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-11.webp', 'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-12.webp', 'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-13.webp',
    'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-14.webp', 'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-15.webp', 'img/bodas/boda-thomas-cinthya/boda-thomas-cinthya-16.webp',
  ],
  'empresas-a3vte': [
    'img/empresas/a3vte/a3vte-01.webp', 'img/empresas/a3vte/a3vte-03.webp', 'img/empresas/a3vte/a3vte-04.webp',
    'img/empresas/a3vte/a3vte-05.webp', 'img/empresas/a3vte/a3vte-08.webp', 'img/empresas/a3vte/a3vte-10.webp',
    'img/empresas/a3vte/a3vte-12.webp', 'img/empresas/a3vte/a3vte-13.webp', 'img/empresas/a3vte/a3vte-15.webp',
    'img/empresas/a3vte/a3vte-16.webp',
  ],
  'colaciones-sagrado-corazon': [
    'img/colaciones/sagrado-corazon-2026/colacion-01.webp',
    'img/colaciones/sagrado-corazon-2026/colacion-02.webp',
    'img/colaciones/sagrado-corazon-2026/colacion-03.webp',
    'img/colaciones/sagrado-corazon-2026/colacion-04.webp',
    'img/colaciones/sagrado-corazon-2026/colacion-05.webp',
    'img/colaciones/sagrado-corazon-2026/colacion-06.webp',
    'img/colaciones/sagrado-corazon-2026/colacion-07.webp',
    'img/colaciones/sagrado-corazon-2026/colacion-08.webp',
    'img/colaciones/sagrado-corazon-2026/colacion-09.webp',
    'img/colaciones/sagrado-corazon-2026/colacion-10.webp',
  ],
  'contenido-yolo': [
    'img/contenido/yolo/yolo-01.webp', 'img/contenido/yolo/yolo-02.webp', 'img/contenido/yolo/yolo-03.webp',
    'img/contenido/yolo/yolo-04.webp', 'img/contenido/yolo/yolo-05.webp', 'img/contenido/yolo/yolo-06.webp',
    'img/contenido/yolo/yolo-07.webp', 'img/contenido/yolo/yolo-08.webp', 'img/contenido/yolo/yolo-09.webp',
  ],
};

let currentGallery = '';
let currentIndex = 0;

function openLightbox(gallery, index) {
  if (!galleries[gallery]) return;
  currentGallery = gallery;
  currentIndex = index;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function navigateLightbox(direction) {
  const images = galleries[currentGallery];
  if (!images) return;
  currentIndex = (currentIndex + direction + images.length) % images.length;
  updateLightbox();
}

function updateLightbox() {
  const images = galleries[currentGallery];
  if (!images) return;
  document.getElementById('lb-img').src = images[currentIndex];
  document.getElementById('lb-counter').textContent = `${currentIndex + 1} / ${images.length}`;
}

/** @param {string} categoryId */
function switchMainCategory(categoryId, buttonEl) {
  document.querySelectorAll('.cat-panel').forEach((p) => p.classList.remove('active'));
  document.querySelectorAll('.mtab').forEach((b) => b.classList.remove('active'));

  const categoryEl = document.getElementById(`cat-${categoryId}`);
  if (!categoryEl) return;
  categoryEl.classList.add('active');
  buttonEl.classList.add('active');

  // Reset sub-tabs within this category back to the first one.
  const subTabs = categoryEl.querySelectorAll('.stab');
  const panels = categoryEl.querySelectorAll('.event-panel');
  if (subTabs.length) {
    subTabs.forEach((b) => b.classList.remove('active'));
    subTabs[0].classList.add('active');
    panels.forEach((p, i) => p.classList.toggle('active', i === 0));
  }

  document.getElementById('mainTabs').scrollIntoView({ behavior: 'smooth', block: 'start' });
  triggerReveal();
}

/** @param {string} categoryId @param {string} subId */
function switchSubCategory(categoryId, subId, buttonEl) {
  const categoryEl = document.getElementById(`cat-${categoryId}`);
  if (!categoryEl) return;
  categoryEl.querySelectorAll('.stab').forEach((b) => b.classList.remove('active'));
  categoryEl.querySelectorAll('.event-panel').forEach((p) => p.classList.remove('active'));
  buttonEl.classList.add('active');

  const target = document.getElementById(`ev-${categoryId}-${subId}`);
  if (target) target.classList.add('active');
  triggerReveal();
}

/**
 * Reproductor a pantalla completa. Cada tarjeta muestra una miniatura
 * (facade) y el reproductor real (YouTube o MP4 local) se crea solo al
 * hacer clic, dentro de una capa negra que cubre toda la ventana y que
 * además pide pantalla completa real. La miniatura nunca se toca: al
 * terminar el video (o al cerrar / salir con Esc) la capa se elimina y
 * todo vuelve exactamente al origen.
 */
let activeStage = null; // { stage, opener }

function closeVideo() {
  if (!activeStage) return;
  const { stage, opener } = activeStage;
  activeStage = null;
  const fs = document.fullscreenElement || document.webkitFullscreenElement;
  stage.remove();
  document.body.classList.remove('vid-open');
  if (fs && (document.exitFullscreen || document.webkitExitFullscreen)) {
    try {
      const r = (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      if (r && r.catch) r.catch(() => {});
    } catch (_) { /* ya salió */ }
  }
  if (opener && opener.isConnected) opener.focus({ preventScroll: true });
}

function playVideo(buttonEl) {
  const id = buttonEl.dataset.videoId;
  const localSrc = buttonEl.dataset.videoSrc;
  const isYoutube = /^[\w-]{11}$/.test(id || '');
  const isLocal = /^img\/contenido\/[\w\-./]+\.mp4$/.test(localSrc || '');
  if (!isYoutube && !isLocal) return;

  closeVideo();
  const title = buttonEl.dataset.title || 'Video · C.M.G. Producciones';

  let player;
  if (isLocal) {
    // Video alojado en el propio sitio (MP4): reproductor nativo del navegador.
    player = document.createElement('video');
    player.src = localSrc;
    player.controls = true;
    player.autoplay = true;
    // Siempre en línea dentro de la capa: así el botón ✕ para salir existe también en iPhone.
    player.playsInline = true;
    player.preload = 'auto';
    player.setAttribute('controlslist', 'nodownload');
    player.setAttribute('aria-label', title);
    player.addEventListener('ended', closeVideo);
    player.addEventListener('webkitendfullscreen', closeVideo); // iPhone: cierra el modo nativo
  } else {
    player = document.createElement('iframe');
    player.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
    player.title = title;
    player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture';
    player.allowFullscreen = true;
    // Sin cargar la API de YouTube (CSP): se escucha el estado por postMessage.
    player.addEventListener('load', () => {
      const send = (msg) => player.contentWindow.postMessage(JSON.stringify(msg), 'https://www.youtube.com');
      send({ event: 'listening', id: 1, channel: 'widget' });
      send({ event: 'command', func: 'addEventListener', args: ['onStateChange'], id: 1, channel: 'widget' });
    });
  }
  player.className = 'vid-frame';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'vid-close';
  closeBtn.dataset.action = 'close-video';
  closeBtn.setAttribute('aria-label', 'Cerrar video');
  closeBtn.textContent = '✕';

  const stage = document.createElement('div');
  stage.className = 'vid-stage';
  stage.setAttribute('role', 'dialog');
  stage.setAttribute('aria-modal', 'true');
  stage.setAttribute('aria-label', title);
  stage.append(player, closeBtn);

  document.body.append(stage);
  document.body.classList.add('vid-open');
  activeStage = { stage, opener: buttonEl };

  // Pantalla completa real (dentro del gesto de clic). Si el navegador no la permite,
  // la capa igual cubre toda la ventana.
  const goFullscreen = stage.requestFullscreen || stage.webkitRequestFullscreen;
  if (goFullscreen) {
    try {
      const r = goFullscreen.call(stage);
      if (r && r.catch) r.catch(() => {});
    } catch (_) { /* queda como capa a ventana completa */ }
  }
  player.focus();
}

function initVideoEndHandlers() {
  // YouTube avisa onStateChange con info 0 = terminó.
  window.addEventListener('message', (event) => {
    if (event.origin !== 'https://www.youtube.com' || !activeStage) return;
    let data;
    try { data = JSON.parse(event.data); } catch (_) { return; }
    if (data.event !== 'onStateChange' || data.info !== 0) return;
    const frame = activeStage.stage.querySelector('iframe');
    if (frame && frame.contentWindow === event.source) closeVideo();
  });
  // Salir de pantalla completa (Esc / botón del navegador) cierra el video.
  const onFsChange = () => {
    if (!document.fullscreenElement && !document.webkitFullscreenElement) closeVideo();
  };
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);
  // Si no hubo pantalla completa real, Esc también cierra la capa.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeStage) closeVideo();
  });
}

/**
 * Si un MP4 local todavía no fue subido (o falla al cargar), esconde su
 * tarjeta; si no queda ninguna visible, esconde todo el bloque. Así el
 * portfolio nunca muestra videos rotos.
 */
function hideBrokenLocalVideo(video) {
  const card = video.closest('.vid-card');
  const block = video.closest('[data-local-videos]');
  if (!card || !block) return;
  card.hidden = true;
  if (!block.querySelector('.vid-card:not([hidden])')) block.hidden = true;
}

function initLocalVideoFallback() {
  // 'error' no burbujea: se escucha en fase de captura.
  document.addEventListener('error', (event) => {
    if (event.target instanceof HTMLVideoElement) hideBrokenLocalVideo(event.target);
  }, true);
  // Por si el error ocurrió antes de registrar el listener.
  const check = () => document.querySelectorAll('[data-local-videos] video').forEach((v) => {
    if (v.error) hideBrokenLocalVideo(v);
  });
  check();
  window.addEventListener('load', check);
}

function initDelegatedActions() {
  document.addEventListener('click', (event) => {
    const el = event.target.closest('[data-action]');

    // Clicking the lightbox backdrop (not its children) closes it.
    if (event.target.id === 'lightbox') {
      closeLightbox();
    }

    if (!el) return;
    const action = el.dataset.action;

    switch (action) {
      case 'open-lightbox':
        openLightbox(el.dataset.gallery, Number(el.dataset.index));
        break;
      case 'close-lightbox':
        closeLightbox();
        break;
      case 'lightbox-nav':
        navigateLightbox(Number(el.dataset.dir));
        break;
      case 'switch-main':
        switchMainCategory(el.dataset.target, el);
        break;
      case 'switch-sub':
        switchSubCategory(el.dataset.cat, el.dataset.sub, el);
        break;
      case 'play-video':
        playVideo(el);
        break;
      case 'close-video':
        closeVideo();
        break;
      default:
        break;
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (event.key === 'ArrowRight') navigateLightbox(1);
    if (event.key === 'ArrowLeft') navigateLightbox(-1);
    if (event.key === 'Escape') closeLightbox();
  });

  // Several [data-action] triggers are <div role="button"> (thumbnails,
  // the hamburger icon) rather than real <button> elements, so Enter/Space
  // activation isn't free from the browser — wire it up explicitly.
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const el = event.target.closest('[data-action][role="button"]');
    if (!el) return;
    event.preventDefault();
    el.click();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initSiteChrome('portfolio.html');
  initLocalVideoFallback();
  initVideoEndHandlers();
  initDelegatedActions();
  initReveal();
});
