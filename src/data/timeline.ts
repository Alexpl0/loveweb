/* =====================================================================
   "Nuestra historia" — los hitos de su relacion.
   Agrega, quita o reordena objetos. El sitio se actualiza solo.

   - fecha: texto libre ("Marzo 2024", "El verano pasado", etc.)
   - titulo: corto
   - descripcion: 1-3 lineas
   - imagen: OPCIONAL. Si la pones, debe estar en /public/images/
            y aqui se referencia como "/images/nombre.jpg".
   - emoji: OPCIONAL, un detallito visual para el punto del timeline.
   ===================================================================== */

export interface TimelineEvent {
  fecha: string;
  titulo: string;
  descripcion: string;
  imagen?: string;
  emoji?: string;
}

export const timeline: TimelineEvent[] = [
  {
    fecha: 'El dia que te conoci',
    titulo: 'Donde empezo todo',
    descripcion:
      'Estuvimos en la misma secundaria sin hablarnos, hasta que contesté tu nota bromeando que yo ni sabía cómo sacarte plática. Esa fue la coincidencia más afortunada de mi vida.',
    emoji: '📱',
    // imagen: '/images/historia-1.jpg',
  },
  {
    fecha: 'Nuestra primera cita',
    titulo: 'La primera vez que salimos',
    descripcion: 
      'Iba súper nervioso. Mi plan era Café Santino pero estaba cerrado, así que terminamos en "Plantas y Café". Aún no sabía cuánto amabas las plantas, pero el destino sabía exactamente dónde debíamos estar.',
    emoji: '🪴',
  },
  {
    fecha: 'Aquel viaje',
    titulo: 'Lejos, juntos',
    descripcion:
      'Me invitaste a ir con tus papás y yo iba más estresado por el clima y la carretera que por todo lo demás jaja. Fue una escapada increíble que me encantó compartir contigo.',
    emoji: '🛣️',
  },
  {
    fecha: 'Ese momento que no olvido',
    titulo: 'Cuando supe que eras tu',
    descripcion:
      'En el día de San Valentín, esa cena tan linda fue demasiado cool y romántica. Nos tomaron esa foto Polaroid y recuerdo perfecto que desde esos días yo ya moría de ganas de pedirte que fueras mi novia.',
    emoji: '📸',
  },
  {
    fecha: 'Hoy',
    titulo: 'Aqui, contigo',
    descripcion:
      'Agradezco cada momento, cada risa y todo lo que hemos pasado desde aquel noviembre. Soy el más afortunado por tenerte y me emociona todo lo que nos falta por escribir.',
    emoji: '❤️',
  },
];
