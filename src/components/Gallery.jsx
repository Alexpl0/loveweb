import { useState, useEffect, useCallback } from 'react';
import { gallery } from '../data/gallery';
import { useReveal } from '../hooks/useReveal';
import './Gallery.css';

export default function Gallery() {
  const { ref, visible } = useReveal();
  const [index, setIndex] = useState(null); // null = lightbox cerrado
  const isOpen = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length)),
    []
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % gallery.length)),
    []
  );

  // Bloquea el scroll del fondo y habilita teclado mientras esta abierto
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close, prev, next]);

  // Swipe en movil
  const [touchX, setTouchX] = useState(null);
  const onTouchStart = (e) => setTouchX(e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (dx > 50) prev();
    else if (dx < -50) next();
    setTouchX(null);
  };

  return (
    <section ref={ref} className={`gallery island ${visible ? 'in' : ''}`} id="momentos">
      <div className="container container--narrow section-title">
        <p className="eyebrow">instantes que guardo</p>
        <h2>Momentos favoritos</h2>
      </div>

      <div className="container">
        <div className="gallery__grid">
          {gallery.map((foto, i) => (
            <button
              key={i}
              className="gallery__tile"
              onClick={() => setIndex(i)}
              aria-label={`Abrir foto: ${foto.caption}`}
            >
              {foto.src ? (
                <img src={foto.src} alt={foto.alt ?? foto.caption} loading="lazy" />
              ) : (
                <span className="gallery__ph" aria-hidden="true">📷</span>
              )}
              <span className="gallery__caption">{foto.caption}</span>
            </button>
          ))}
        </div>
      </div>

      {isOpen && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={close}>
          <button className="lightbox__close" onClick={close} aria-label="Cerrar">
            ×
          </button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Anterior"
          >
            ‹
          </button>

          <figure
            className="lightbox__content"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {gallery[index].src ? (
              <img src={gallery[index].src} alt={gallery[index].alt ?? gallery[index].caption} />
            ) : (
              <div className="lightbox__ph" aria-hidden="true">📷</div>
            )}
            <figcaption>{gallery[index].caption}</figcaption>
          </figure>

          <button
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Siguiente"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
