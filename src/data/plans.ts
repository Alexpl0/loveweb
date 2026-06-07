/* =====================================================================
   "Cosas que nos faltan por hacer"
   - places: lugares físicos (~33 en Querétaro y alrededores)
   - experiences: ideas de citas sin lugar fijo
   ===================================================================== */

export type PlaceType = 'café' | 'restaurante' | 'postre' | 'galería' | 'panadería' | 'bar' | 'atracción' | 'viñedo';

export interface Place {
  nombre: string;
  tipo: PlaceType;
  cocina: string;
  colonia: string;
  emoji: string;
  rating: number;
  horario?: string;
  nota?: string;
  lat: number;
  lng: number;
}

export const places: Place[] = [
  /* ── De tu lista original ──────────────────── */
  {
    nombre: 'Magic Baby Café',
    tipo: 'café', cocina: 'Café de especialidad + ropa vintage',
    colonia: 'Centro', emoji: '☕', rating: 5.0,
    lat: 20.5934, lng: -100.3944,
  },
  {
    nombre: 'Como La Flor',
    tipo: 'café', cocina: 'Café · Cocina mexicana contemporánea',
    colonia: 'Centro', emoji: '🌸', rating: 4.8,
    horario: 'Todos los días 9am–8pm',
    lat: 20.5949, lng: -100.3927,
  },
  {
    nombre: 'Peregrina Gelato Café',
    tipo: 'postre', cocina: 'Gelato artesanal · Café',
    colonia: 'El Jacal', emoji: '🍨', rating: 4.8,
    horario: 'Lun–Sáb 8:30am–8:30pm · Dom cerrado',
    lat: 20.5676, lng: -100.4106,
  },
  {
    nombre: 'Ebisumaru Ramen Álamos',
    tipo: 'restaurante', cocina: 'Ramen japonés',
    colonia: 'Álamos 2a Sección', emoji: '🍜', rating: 4.8,
    horario: 'Mar–Dom 1pm–8pm · Lun cerrado',
    lat: 20.6045, lng: -100.3788,
  },
  {
    nombre: 'Juanita Coffee Shop',
    tipo: 'café', cocina: 'Café · Croissants · Pizza',
    colonia: 'Centro', emoji: '🥐', rating: 4.7,
    horario: 'Lun–Vie 10am–8/9pm · Sáb 1pm–9pm',
    lat: 20.5895, lng: -100.3975,
  },
  {
    nombre: 'Bistrot Panfilia',
    tipo: 'café', cocina: 'Bistró · Sourdough · Brunch',
    colonia: 'La Santa Cruz', emoji: '🥖', rating: 4.7,
    horario: 'Lun–Dom 8am–2:30pm',
    lat: 20.5963, lng: -100.3870,
  },
  {
    nombre: 'Gota Gota — Flores & Café',
    tipo: 'café', cocina: 'Café de especialidad · Florería',
    colonia: 'Jardines de Querétaro', emoji: '💐', rating: 4.8,
    horario: 'Lun–Vie 8:30am–8:30pm · Sáb 9am–4pm',
    lat: 20.5947, lng: -100.3769,
  },
  {
    nombre: 'Dokkebi Gul',
    tipo: 'restaurante', cocina: 'Comida coreana',
    colonia: 'La Santa Cruz', emoji: '🇰🇷', rating: 4.5,
    horario: 'Mar–Sáb 2pm–8:30pm · Dom 2pm–6:30pm',
    lat: 20.5951, lng: -100.3855,
  },
  {
    nombre: 'AMIR Restaurant',
    tipo: 'restaurante', cocina: 'Cocina de Medio Oriente · Pitas · Hummus',
    colonia: 'Álamos 2a Sección', emoji: '🧆', rating: 4.4,
    horario: 'Lun–Mar 1pm–11pm · Mié–Dom hasta 2:30am',
    lat: 20.6052, lng: -100.3824,
  },
  {
    nombre: 'Casa Antonieta',
    tipo: 'restaurante', cocina: 'Brunch · Cocina mexicana',
    colonia: 'Arboledas del Río', emoji: '🏡', rating: 4.3,
    lat: 20.6000, lng: -100.3846,
  },
  {
    nombre: 'Niumi Café',
    tipo: 'café', cocina: 'Café · Brunch',
    colonia: 'Jardines de Querétaro', emoji: '☕', rating: 4.4,
    horario: 'Mar–Dom 9am–4/9pm',
    lat: 20.5950, lng: -100.3811,
  },
  {
    nombre: 'M108 Curaduría',
    tipo: 'galería', cocina: 'Galería de arte privada',
    colonia: 'Centro', emoji: '🎨', rating: 4.3,
    horario: 'Mié–Vie 10am–2pm y 5–8pm · Sáb 10am–2pm',
    lat: 20.5904, lng: -100.3984,
  },
  {
    nombre: 'Mazadoux',
    tipo: 'café', cocina: 'Café · Postres · Snacks nocturnos',
    colonia: 'El Mirador', emoji: '🌙', rating: 4.6,
    horario: 'Todos los días 6pm–10pm',
    nota: 'Solo abre en la tarde-noche, perfecto para después de cenar',
    lat: 20.5984, lng: -100.3345,
  },
  {
    nombre: 'Masamor Pan de Casa',
    tipo: 'panadería', cocina: 'Panadería artesanal · Masa madre',
    colonia: 'La Santa Cruz', emoji: '🍞', rating: 4.8,
    horario: 'Mié–Sáb 10am–5pm',
    lat: 20.5924, lng: -100.3854,
  },
  {
    nombre: 'Helados Ártico',
    tipo: 'postre', cocina: 'Helados artesanales',
    colonia: 'Centro', emoji: '🧊', rating: 4.9,
    horario: 'Lun–Sáb 12pm–8pm · Dom 12pm–7pm',
    lat: 20.5949, lng: -100.3992,
  },
  {
    nombre: 'Sinless Frozen Bar',
    tipo: 'postre', cocina: 'Helados sin azúcar · Veganos',
    colonia: 'Juriquilla', emoji: '🍦', rating: 4.9,
    horario: 'Lun–Sáb 8:30am–8:30pm · Dom 10am–8:30pm',
    lat: 20.6921, lng: -100.4409,
  },
  {
    nombre: 'Estampilla Cocina & Café',
    tipo: 'café', cocina: 'Café · Cocina de autor',
    colonia: 'Centro', emoji: '📮', rating: 4.4,
    lat: 20.5943, lng: -100.3921,
  },
  {
    nombre: 'Bon Aroma Café',
    tipo: 'café', cocina: 'Café · Churros · Postres',
    colonia: 'El Mirador', emoji: '🍮', rating: 4.5,
    horario: 'Todos los días 2pm–10pm',
    lat: 20.5977, lng: -100.3328,
  },
  {
    nombre: 'Cava Cristera by Mo Kalí',
    tipo: 'restaurante', cocina: 'Cocina mexicana · Vista panorámica',
    colonia: 'San José la Peñuela', emoji: '🍷', rating: 4.2,
    horario: 'Vie 12pm–6pm · Sáb–Dom 10am–6pm',
    nota: 'Escapadita fuera de la ciudad, la vista lo vale',
    lat: 20.6987, lng: -100.1196,
  },
  {
    nombre: 'Latitud20',
    tipo: 'restaurante', cocina: 'Brunch · Desayunos',
    colonia: 'Tequisquiapan', emoji: '🥞', rating: 4.8,
    horario: 'Lun–Vie 8am–3pm · Sáb–Dom 8am–3:30pm',
    nota: 'En Tequisquiapan, buena excusa para una escapadita',
    lat: 20.5218, lng: -99.8935,
  },

  /* ── Nuevos lugares ────────────────────────── */
  {
    nombre: 'Tudor Cocktail Club',
    tipo: 'bar', cocina: 'Coctelería de autor · Mixología',
    colonia: 'Centro Histórico', emoji: '🍸', rating: 4.6,
    horario: 'Lun–Sáb 7pm–2am · Dom cerrado',
    nota: 'Bar en casona antigua, cada coctel está diseñado a tu modo',
    lat: 20.5930, lng: -100.3863,
  },
  {
    nombre: "Hank's New Orleans Café",
    tipo: 'bar', cocina: 'Cocina cajún · Ostras · Bar',
    colonia: 'Centro', emoji: '🦪', rating: 4.5,
    nota: 'Terraza con vista a la Plaza de la Constitución',
    lat: 20.5919, lng: -100.3919,
  },
  {
    nombre: 'Hacienda Laborcilla',
    tipo: 'restaurante', cocina: 'Cocina internacional · Hacienda s. XVII',
    colonia: 'Colinas del Parque', emoji: '🌿', rating: 4.5,
    horario: 'Lun–Sáb 8am–11:30pm · Dom 9am–10:30pm',
    nota: 'Una de las experiencias más completas de la ciudad',
    lat: 20.6129, lng: -100.3886,
  },
  {
    nombre: 'Mochomos Querétaro',
    tipo: 'restaurante', cocina: 'Cocina sonorense · Cortes de carne',
    colonia: 'Colinas del Parque', emoji: '🥩', rating: 4.5,
    horario: 'Lun–Sáb 1pm–12am · Dom 1pm–7pm',
    lat: 20.6071, lng: -100.3777,
  },
  {
    nombre: "L'Osteria Il Duomo",
    tipo: 'restaurante', cocina: 'Italiana · Pastas frescas · Vinos',
    colonia: 'Antea', emoji: '🍝', rating: 4.6,
    horario: 'Todos los días 1pm–12am',
    lat: 20.6749, lng: -100.4377,
  },
  {
    nombre: 'Casa Silva',
    tipo: 'restaurante', cocina: 'Cocina de autor · Cortes · Cócteles',
    colonia: 'Residencial Viveros', emoji: '🍽️', rating: 4.6,
    horario: 'Lun–Sáb 8am–12:30am · Dom 8am–6pm',
    nota: 'Muy recomendado para cena romántica',
    lat: 20.6073, lng: -100.3780,
  },
  {
    nombre: 'SkyWalkers',
    tipo: 'restaurante', cocina: 'Temático Star Wars · Americana',
    colonia: 'Jurica', emoji: '⚔️', rating: 4.6,
    horario: 'Lun–Jue 1pm–11pm · Vie–Sáb 1pm–12am · Dom 1pm–9pm',
    nota: 'Show de sables de luz y staff en personaje — diferente total',
    lat: 20.6488, lng: -100.4331,
  },
  {
    nombre: 'Sky Garden Rooftop Bar',
    tipo: 'bar', cocina: 'Bar · Cócteles · Vista panorámica',
    colonia: 'Centro', emoji: '🌆', rating: 4.1,
    horario: 'Mar–Dom 4pm en adelante',
    nota: 'Rooftop con vista a los campanarios del Centro Histórico',
    lat: 20.5885, lng: -100.3900,
  },
  {
    nombre: 'Viñedos Puerta del Lobo',
    tipo: 'viñedo', cocina: 'Cata de vinos · Restaurante Ruinas',
    colonia: 'El Lobo (40 min de Qro)', emoji: '🍇', rating: 4.4,
    horario: 'Lun–Jue 12pm–6pm · Vie–Sáb 12pm–9pm · Dom 11am–9pm',
    nota: 'Día de campo con vino, vineyard y comida espectacular',
    lat: 20.7002, lng: -100.2012,
  },
  {
    nombre: 'Restaurante Donato',
    tipo: 'viñedo', cocina: 'Internacional · Dentro del viñedo Donato',
    colonia: 'Bernal', emoji: '🌄', rating: 4.5,
    horario: 'Vie–Dom 9am–8:30pm · Lun/Mié/Jue 1pm–7pm',
    nota: 'Vista al viñedo desde la mesa — ideal para un sábado especial',
    lat: 20.6971, lng: -99.9638,
  },
  {
    nombre: 'Museo de Arte Contemporáneo (MARQ)',
    tipo: 'galería', cocina: 'Museo de arte contemporáneo · Entrada libre',
    colonia: 'La Santa Cruz', emoji: '🖼️', rating: 4.6,
    horario: 'Mar–Dom 10am–5:30pm · Lun cerrado',
    nota: 'Gratis la mayoría de los domingos — instalado en un convento',
    lat: 20.5927, lng: -100.3841,
  },
  {
    nombre: 'Acueducto de Querétaro',
    tipo: 'atracción', cocina: 'Monumento histórico · Paseo nocturno',
    colonia: 'Bosques del Acueducto', emoji: '🏛️', rating: 4.8,
    horario: 'Siempre abierto',
    nota: 'De noche es otra cosa — uno de los mejores paseos de la ciudad',
    lat: 20.5966, lng: -100.3724,
  },
  {
    nombre: 'Jardín Zenea',
    tipo: 'atracción', cocina: 'Plaza pública · Música en vivo los domingos',
    colonia: 'Centro', emoji: '🌳', rating: 4.6,
    horario: 'Siempre abierto',
    nota: 'Los domingos en la tarde hay música y la gente sale a bailar',
    lat: 20.5930, lng: -100.3921,
  },
  {
    nombre: 'Gonta Studio Lab — Cerámica',
    tipo: 'atracción', cocina: 'Taller de cerámica · Clases en pareja',
    colonia: 'Colinas del Cimatario', emoji: '🏺', rating: 5.0,
    horario: 'Mar/Jue 10am–1pm y 6–9pm · Mié 6–9pm · Sáb 10am–1pm',
    nota: 'Hacer cerámica juntos es un planazo — reserven con anticipación',
    lat: 20.5675, lng: -100.3705,
  },
];

/* ═══════════════════════════════════════════════════════════════
   EXPERIENCIAS — ideas de citas sin lugar físico fijo
═══════════════════════════════════════════════════════════════ */

export interface Experience {
  titulo: string;
  descripcion: string;
  emoji: string;
  categoria: 'activa' | 'tranquila' | 'creativa' | 'escapada' | 'en casa';
}

export const experiences: Experience[] = [
  {
    titulo: 'Picnic en el parque',
    descripcion: 'Preparen un lunch casero, lleven una cobija y elijan el parque más bonito. Sin teléfonos en la bolsa.',
    emoji: '🧺', categoria: 'tranquila',
  },
  {
    titulo: 'Hacer cerámica juntos',
    descripcion: 'Taller de cerámica en pareja — spoiler: van a terminar riéndose de sus creaciones.',
    emoji: '🏺', categoria: 'creativa',
  },
  {
    titulo: 'Ver el atardecer en el Mirador',
    descripcion: 'Llevar café o bebida, sentarse, y quedarse hasta que salgan las estrellas.',
    emoji: '🌅', categoria: 'tranquila',
  },
  {
    titulo: 'Noche de películas en casa',
    descripcion: 'Escoger una saga o director, hacer palomitas con chili, y no salir hasta terminar.',
    emoji: '🎬', categoria: 'en casa',
  },
  {
    titulo: 'Cocinar una receta nueva',
    descripcion: 'Elegir algo que ninguno haya preparado. El desastre en la cocina también es el plan.',
    emoji: '👨‍🍳', categoria: 'en casa',
  },
  {
    titulo: 'Clase de baile',
    descripcion: 'Salsa, bachata, lo que sea. El objetivo no es aprender — es reírse el doble.',
    emoji: '💃', categoria: 'activa',
  },
  {
    titulo: 'Escapada a Bernal',
    descripcion: 'Subir la Peña, probar queso y vino, y volver con fotos que parecen de revista.',
    emoji: '⛰️', categoria: 'escapada',
  },
  {
    titulo: 'Recorrido del Centro Histórico de noche',
    descripcion: 'Caminar por las calles del centro sin destino fijo. La ciudad de noche tiene otra magia.',
    emoji: '🌃', categoria: 'tranquila',
  },
  {
    titulo: 'Cata de vinos en un viñedo',
    descripcion: 'Querétaro tiene viñedos increíbles a menos de una hora. Elegir uno y dedicarle todo el día.',
    emoji: '🍷', categoria: 'escapada',
  },
  {
    titulo: 'Desayuno lento un domingo',
    descripcion: 'Sin alarma. Café, hot cakes, fruta. El mejor plan del mundo si lo hacen juntos.',
    emoji: '🥞', categoria: 'en casa',
  },
  {
    titulo: 'Tarde de museo',
    descripcion: 'El MARQ es gratis muchos domingos. Arte contemporáneo, patio bonito y tiempo sin prisa.',
    emoji: '🖼️', categoria: 'creativa',
  },
  {
    titulo: 'Mercado del domingo',
    descripcion: 'Ir al mercado sin lista. Comprar lo que se vea rico, y inventar qué cocinar con eso.',
    emoji: '🛒', categoria: 'activa',
  },
  {
    titulo: 'Noche de juegos de mesa',
    descripcion: 'Elegir juegos que no hayan jugado juntos. Las apuestas son obligatorias (de lo que sea).',
    emoji: '🎲', categoria: 'en casa',
  },
  {
    titulo: 'Senderismo + almuerzo al aire libre',
    descripcion: 'Ruta fácil-media, llevar lunch casero. Descansar en el punto más bonito.',
    emoji: '🥾', categoria: 'activa',
  },
];