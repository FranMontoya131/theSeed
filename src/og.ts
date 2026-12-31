/** Tamaño recomendado por Facebook, LinkedIn, WhatsApp y X para la imagen al compartir. */
export const OG_SIZE = { width: 1200, height: 630 } as const;

/** Imagen de una página: `/` usa `/og/index.jpg` y `/en/cv/` usa `/og/en/cv.jpg`. */
export const ogPath = (pathname: string) => `/og/${ogSlug(pathname)}.jpg`;

export const ogSlug = (pathname: string) => pathname.replace(/^\/|\/$/g, '') || 'index';
