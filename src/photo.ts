import type { ImageMetadata } from 'astro';

/** Foto en `src/assets/perfil.*`; sin valor si no existe el archivo. */
export const [photo] = Object.values(
  import.meta.glob<ImageMetadata>('/src/assets/perfil.{png,webp,avif,jpg,jpeg}', {
    eager: true,
    import: 'default',
  }),
) as [ImageMetadata?];
