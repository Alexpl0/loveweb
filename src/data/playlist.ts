/* =====================================================================
   "Nuestro soundtrack" — la playlist.

   COMO OBTENER embedUrl de Spotify:
   1. Abre tu playlist -> "..." -> Compartir -> "Insertar playlist".
   2. Copia el link dentro de src="..." del codigo de insercion.
      Forma: https://open.spotify.com/embed/playlist/TU_ID?utm_source=generator

   COMO OBTENER embedUrl de YouTube:
   1. Abre tu playlist en YouTube / YouTube Music.
   2. Toma el ID que aparece despues de list= en la URL.
   3. Construye el embed asi:
      https://www.youtube.com/embed/videoseries?list=TU_ID
   ===================================================================== */

export const playlist = {
  intro: 'Estas canciones me recuerdan a ti, a nosotros, a momentos que no quiero que se borren.',

  spotify: {
    embedUrl: 'https://open.spotify.com/embed/playlist/4w3G0b7ckKajV5GTglvkv9?utm_source=generator',
  },

  youtube: {
    // ID extraido de: music.youtube.com/playlist?list=PLN2yyoPgrn0WU0L1jv3z7r80JkPN9Beln
    embedUrl: 'https://www.youtube.com/embed/videoseries?list=PLN2yyoPgrn0WU0L1jv3z7r80JkPN9Beln',
  },
};