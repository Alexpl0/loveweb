/* =====================================================================
   Configuracion general del sitio.
   Edita aqui los nombres, fechas y textos principales.
   ===================================================================== */

export interface SiteConfig {
  /** Como le quieres llamar a ella en el sitio */
  ellaNombre: string;
  /** Tu nombre (para la firma de la carta, footer, etc.) */
  tuNombre: string;
  /** Fecha en que empezo la relacion (YYYY-MM-DD). Alimenta el contador. */
  fechaInicio: string;
  /** Texto grande de la portada */
  heroTitulo: string;
  /** Subtitulo de la portada (1-2 frases) */
  heroSubtitulo: string;
  /** Fecha en que hiciste la pagina (para el footer) */
  fechaCreacion: string;
  /** OPCIONAL: cuenta regresiva hacia un evento (viaje, aniversario...) */
  proximoEvento?: { titulo: string; fecha: string };
}

export const site: SiteConfig = {
  ellaNombre: 'Viky',
  tuNombre: 'Alejandro',
  fechaInicio: '2026-03-08',
  heroTitulo: 'Para la persona que hace que todo valga la pena',
  heroSubtitulo:
    'Una pequeña página solo para ti, con nuestros recuerdos y un par de sorpresas.',
  fechaCreacion: '2026-06-08',
  // Descomenta para activar la cuenta regresiva en la seccion de contadores:
  // proximoEvento: { titulo: 'Nuestro proximo viaje', fecha: '2026-12-24' },
};
