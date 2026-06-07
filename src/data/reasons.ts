/* =====================================================================
   "Razones por las que te amo" — tarjetas que se voltean.

   - titulo: el frente de la tarjeta (corto). Ej: "Tu risa".
   - detalle: el reverso, algo mas personal (1-2 lineas).
   - emoji: OPCIONAL, un detallito visual.
   ===================================================================== */

export interface Reason {
  titulo: string;
  detalle: string;
  emoji?: string;
}

export const reasons: Reason[] = [
  { 
    titulo: 'Tu risa', 
    detalle: 'Es mi sonido favorito. La escucho y automáticamente se me arregla el día entero.', 
    emoji: '😄' 
  },
  { 
    titulo: 'Lo interesante que eres', 
    detalle: 'Me encanta escucharte hablar de todo lo que te gusta, siempre aprendo algo nuevo contigo.', 
    emoji: '✨' 
  },
  { 
    titulo: 'Tu manera de ver el mundo', 
    detalle: 'Tienes una perspectiva única de la vida que me fascina y me complementa.', 
    emoji: '🌎' 
  },
  { 
    titulo: 'Eres la más hermosa', 
    detalle: 'No importa el día ni la hora, para mí siempre eres la mujer más bonita del universo.', 
    emoji: '😍' 
  },
  { 
    titulo: 'Tu pasión', 
    detalle: 'Ver cómo te iluminas y te emocionas cuando hablas de las cosas que amas (¡como tus plantas!) es de mis cosas favoritas.', 
    emoji: '🪴' 
  },
  { 
    titulo: 'Tus lindos detalles', 
    detalle: 'Siempre encuentras la forma de hacerme sentir súper especial y querido todos los días.', 
    emoji: '💌' 
  },
  { 
    titulo: 'Nuestros besos', 
    detalle: 'Cualquier momento se vuelve perfecto si nos podemos dar esos besos tan lindos.', 
    emoji: '💋' 
  },
  { 
    titulo: 'Simplemente tú', 
    detalle: 'No necesito buscarle más. Eres Vicky, y con eso me basta para ser el más feliz.', 
    emoji: '💛' 
  },
];
