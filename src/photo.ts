import type { ImageMetadata } from 'astro';

/** Foto en `src/assets/perfil.*`; sin valor si no existe el archivo. */
const [[path, image] = []] = Object.entries(
  import.meta.glob<ImageMetadata>('/src/assets/perfil.{png,webp,avif,jpg,jpeg}', {
    eager: true,
    import: 'default',
  }),
) as [string, ImageMetadata][];

export const photo = image;
/** Ruta del archivo desde la raíz del proyecto. */
export const photoPath = path;
