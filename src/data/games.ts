/* =====================================================================
   "Preguntas y juegos" — Data file
   ===================================================================== */

export const preguntas: string[] = [
  '¿Cuál ha sido tu momento favorito de este año juntos?',
  '¿Qué es lo que más te gustaría que hiciéramos pronto?',
  '¿Cuál es el recuerdo nuestro que más te hace reír?',
  '¿Qué canción te recuerda a nosotros?',
  '¿Qué es algo que siempre quisiste decirme y no has dicho?',
];

export interface ThisOrThatPair {
  a: string;
  b: string;
  myChoice: 'a' | 'b';
}

export const thisOrThat: ThisOrThatPair[] = [
  { a: 'Peli en casa', b: 'Salir a cenar', myChoice: 'b' },
  { a: 'Tacos', b: 'Pizza', myChoice: 'a' },
  { a: 'Playa', b: 'Montaña', myChoice: 'b' },
  { a: 'Madrugar juntos', b: 'Desvelarnos juntos', myChoice: 'a' },
  { a: 'Café', b: 'Té', myChoice: 'a' },
  { a: 'Plan espontáneo', b: 'Plan organizado', myChoice: 'b' },
  { a: 'Abrazar fuerte', b: 'Beso de buenos días', myChoice: 'a' },
];

/* ── Ahorcado ─────────────────────────────────────────────────────── */
export const palabrasCarino: string[] = [
  'AMOR',
  'PRINCESA',
  'HERMOSA',
  'TWINKIWINKI',
];

/* ── Ruleta de Citas ──────────────────────────────────────────────── */
export type DateCategory = 'romántico' | 'aventura' | 'relax' | 'foodie' | 'sorpresa';

export interface DateIdea {
  category: DateCategory;
  idea: string;
  emoji: string;
  details: string;
}

export const dateIdeas: DateIdea[] = [
  {
    category: 'romántico',
    idea: 'Cena a la luz de velas en casa',
    emoji: '🕯️',
    details: 'Cocinen juntos su platillo favorito, pongan música de fondo y desconéctense del mundo por una noche.',
  },
  {
    category: 'romántico',
    idea: 'Ver el atardecer en un mirador',
    emoji: '🌅',
    details: 'Lleven una cobija, música en el cel y quédense hasta que salgan las estrellas.',
  },
  {
    category: 'romántico',
    idea: 'Carta + detalle sorpresa',
    emoji: '💌',
    details: 'Escríbele una carta de por qué la amas y escóndela en algún lugar que ella vaya a encontrar.',
  },
  {
    category: 'aventura',
    idea: 'Explorar un pueblo mágico',
    emoji: '🗺️',
    details: 'Elijan un pueblo mágico cercano, vayan sin itinerario fijo y dejen que el día los sorprenda.',
  },
  {
    category: 'aventura',
    idea: 'Senderismo + picnic',
    emoji: '🥾',
    details: 'Elijan una ruta de nivel fácil-medio, lleven lunch casero y descansen en el punto más bonito.',
  },
  {
    category: 'aventura',
    idea: 'Clase de algo nuevo juntos',
    emoji: '🎨',
    details: 'Cocina, cerámica, baile — lo que nunca hayan hecho. El chiste es reírse juntos aprendiendo.',
  },
  {
    category: 'relax',
    idea: 'Spa casero',
    emoji: '🛁',
    details: 'Mascarillas, velas, música suave y mucho tiempo para no hacer nada más que estar juntos.',
  },
  {
    category: 'relax',
    idea: 'Maratón de su serie favorita',
    emoji: '📺',
    details: 'Sin culpa, sin límite de episodios. Cubijas, palomitas y pausar cuando quieran.',
  },
  {
    category: 'relax',
    idea: 'Tarde de lectura en un café',
    emoji: '☕',
    details: 'Cada quien con su libro o playlist, pero juntos. El silencio cómodo también es amor.',
  },
  {
    category: 'foodie',
    idea: 'Tour de tacos nocturnos',
    emoji: '🌮',
    details: 'Recorran al menos 3 taquerías distintas en la noche. La única regla: pedir algo diferente en cada una.',
  },
  {
    category: 'foodie',
    idea: 'Cocinar una receta nueva juntos',
    emoji: '👨‍🍳',
    details: 'Elijan algo que ninguno de los dos haya cocinado. El desastre en la cocina también cuenta como plan.',
  },
  {
    category: 'foodie',
    idea: 'Desayuno lento un domingo',
    emoji: '🥞',
    details: 'Hot cakes, fruta, jugo, sin prisa. El mejor plan del mundo si lo hacen juntos.',
  },
  {
    category: 'sorpresa',
    idea: 'Plan misterioso (tú decides todo)',
    emoji: '🎲',
    details: 'Organiza cada detalle sin decirle a dónde van. Solo dile qué ponerse. El misterio es el plan.',
  },
  {
    category: 'sorpresa',
    idea: 'Recrear su primera cita',
    emoji: '🔁',
    details: 'Mismo lugar, misma ropa si pueden, misma actitud nerviosa de la primera vez. Pero ahora con todo lo que saben.',
  },
  {
    category: 'sorpresa',
    idea: 'Polaroids + carta del futuro',
    emoji: '📸',
    details: 'Tomen fotos juntos en distintos lugares del día, y al final escriban una carta que leerán dentro de un año.',
  },
];

/* ── Frases románticas ────────────────────────────────────────────── */
export interface RomanticQuote {
  text: string;
  author: string;
}

export const romanticQuotes: RomanticQuote[] = [
  { text: 'I had the best day with you today.', author: 'Taylor Swift' },
  { text: 'You are the best thing that\'s ever been mine.', author: 'Taylor Swift' },
  { text: 'Long story short, I survived. And you were there.', author: 'Taylor Swift' },
  { text: 'You are the one I have been waiting for.', author: 'Taylor Swift' },
  { text: 'I\'m so in love that I acted insane. And that\'s the way you\'ll leave me.', author: 'Taylor Swift' },
  { text: 'You\'re my best friend. And we\'re dancing in a snow globe round and round.', author: 'Taylor Swift' },
  { text: 'I remember thinking I had you. Everything I had — I\'d give to you.', author: 'Taylor Swift' },
  { text: 'All I know since yesterday is everything has changed.', author: 'Taylor Swift' },
  { text: 'Amar no es mirarse el uno al otro, es mirar juntos en la misma dirección.', author: 'Antoine de Saint-Exupéry' },
  { text: 'Eres la persona con quien quiero seguir pasando el tiempo.', author: '— con cariño' },
  { text: 'El amor no se explica. Se vive, se siente y te cambia sin pedirte permiso.', author: '— anónimo' },
  { text: 'Hay personas que entran en tu vida y hacen que todo tenga más sentido.', author: '— anónimo' },
  { text: 'No busco alguien perfecto. Busco alguien perfectamente compatible conmigo.', author: '— anónimo' },
  { text: 'Cuando estoy contigo, el tiempo pasa diferente. Más rápido, pero mejor.', author: '— con cariño' },
  { text: 'Eres de esas personas que te hacen querer ser mejor persona.', author: '— con cariño' },
  { text: 'El amor verdadero no se parece a las películas. Se parece a un domingo tranquilo juntos.', author: '— anónimo' },
  { text: 'No sé cómo explicarte lo mucho que significas para mí. Pero aquí está el intento.', author: '— con cariño' },
  { text: 'Wherever you are is the place I want to be.', author: '— con cariño' }, 
];