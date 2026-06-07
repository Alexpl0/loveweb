/* =====================================================================
   "Momentos favoritos" — la galeria / scrapbook.

   - src: ruta de la foto en /public/images/ (ej. "/images/foto1.jpg").
          Si la dejas vacia ("") se muestra un mosaico bonito de relleno
          hasta que pongas la foto real.
   - caption: el textito estilo scrapbook.
   - alt: OPCIONAL, descripcion para accesibilidad.
   ===================================================================== */

export interface Photo {
  src: string;
  caption: string;
  alt?: string;
}

export const gallery: Photo[] = [
  { src: 'images\\lugarFav.jpg', caption: 'Nuestro lugar favorito' },
  { src: 'images\\Selfie.jpg', caption: 'La selfie mas linda que tenemos' },
  { src: 'images\\DiaCualquiera.jpg', caption: 'Un dia cualquiera, contigo' },
  { src: 'images\\ViajeJuntos.jpg', caption: 'El primer viaje juntos' },
  { src: 'images\\NocheJuntos.jpg', caption: 'Esa noche especial' },
  { src: 'images\\SoloDos.jpg', caption: 'Solo nosotros dos' },
];
