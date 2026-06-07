import { useEffect, useRef, useState } from 'react';

/**
 * Animacion de entrada controlada por React (no por el script global).
 * Devuelve un ref para el elemento raiz y un booleano "visible".
 * Una vez visible, se queda visible: por eso los re-renders no rompen nada.
 */
export function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Respeta a quien prefiere menos movimiento: muestra de inmediato.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}
