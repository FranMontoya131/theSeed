// Imagen que muestran WhatsApp, LinkedIn y otras redes al compartir cada página.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import satori from 'satori';
import sharp from 'sharp';
import { getEntries } from '@/entries';
import { LANGS, localePath, textsFor } from '@/i18n';
import { OG_SIZE, ogSlug } from '@/og';
import { photoPath } from '@/photo';
import { AUTHOR, BLOG_ENABLED, SITE } from '@/site';

interface Card {
  title: string;
  subtitle: string;
  /** Muestra el nombre del sitio junto al logo, si el título no lo dice ya. */
  showName?: boolean;
}

export async function getStaticPaths() {
  const pages = await Promise.all(
    LANGS.map(async (lang) => {
      const t = textsFor(lang);
      const entries = [
        ...(await getEntries('proyectos', lang)),
        ...(BLOG_ENABLED ? await getEntries('blog', lang) : []),
      ];
      const cards: [path: string, card: Card][] = [
        ['/', { title: SITE.name, subtitle: `${t.jobTitle} · React · TypeScript` }],
        ['/cv/', { title: AUTHOR.fullName, subtitle: `CV · ${t.jobTitle}` }],
        ...entries.map(({ entry, slug }): [string, Card] => [
          `/${entry.collection}/${slug}/`,
          {
            title: entry.data.title,
            subtitle: entry.data.tags.slice(0, 3).join(' · '),
            showName: true,
          },
        ]),
      ];
      if (BLOG_ENABLED) {
        cards.push(['/blog/', { title: t.blog, subtitle: t.blogDescription, showName: true }]);
      }
      return cards.map(([path, props]) => ({
        params: { slug: ogSlug(localePath(lang, path)) },
        props,
      }));
    }),
  );
  return pages.flat();
}

const root = process.cwd();
const font = (weight: 500 | 800) =>
  readFile(
    join(
      root,
      `node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-${weight}-normal.woff2`,
    ),
  );
const dataUri = (type: string, data: Buffer) => `data:${type};base64,${data.toString('base64')}`;

const PHOTO_SIZE = 380;
const assets = Promise.all([
  font(500),
  font(800),
  readFile(join(root, 'public/favicon.svg')),
  photoPath &&
    sharp(join(root, photoPath))
      .rotate()
      .resize(PHOTO_SIZE * 2, PHOTO_SIZE * 2, { position: 'top' })
      .jpeg({ quality: 90 })
      .toBuffer(),
]);

/** Satori recibe elementos con la forma de los de React, sin necesitar React. */
const h = (type: string, props: Record<string, unknown>, ...children: unknown[]) => ({
  type,
  props: { ...props, ...(children.length > 0 && { children: children.filter(Boolean) }) },
});

export const GET: APIRoute<Card> = async ({ props: { title, subtitle, showName } }) => {
  const [medium, bold, logo, photo] = await assets;

  const card = h(
    'div',
    {
      style: {
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
        padding: '0 80px',
        backgroundColor: '#0a0a0f',
        backgroundImage:
          'linear-gradient(120deg, rgba(6,182,212,0.16), rgba(10,10,15,0) 45%, rgba(236,72,153,0.2))',
        color: '#f8fafc',
        fontFamily: 'Plus Jakarta Sans',
      },
    },
    h(
      'div',
      { style: { display: 'flex', flexDirection: 'column', width: photo ? 610 : 1040 } },
      h(
        'div',
        { style: { display: 'flex', alignItems: 'center', fontSize: 30, fontWeight: 800 } },
        h('img', { src: dataUri('image/svg+xml', logo), width: 84, height: 84 }),
        showName && h('div', { style: { display: 'flex', marginLeft: 16 } }, SITE.name),
      ),
      h(
        'div',
        {
          style: {
            display: 'flex',
            marginTop: 32,
            fontSize: title.length > 32 ? 54 : 76,
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
          },
        },
        title,
      ),
      h(
        'div',
        {
          style: {
            display: 'flex',
            marginTop: 26,
            fontSize: 30,
            lineHeight: 1.35,
            color: '#a5b4cb',
          },
        },
        subtitle,
      ),
    ),
    photo &&
      h(
        'div',
        {
          style: {
            display: 'flex',
            padding: 6,
            borderRadius: 46,
            backgroundImage: 'linear-gradient(135deg, #06b6d4, #8b5cf6 50%, #ec4899)',
          },
        },
        h('img', {
          src: dataUri('image/jpeg', photo),
          width: PHOTO_SIZE,
          height: PHOTO_SIZE,
          style: { borderRadius: 40 },
        }),
      ),
  );

  const svg = await satori(card as Parameters<typeof satori>[0], {
    ...OG_SIZE,
    fonts: [
      { name: 'Plus Jakarta Sans', data: medium, weight: 500 },
      { name: 'Plus Jakarta Sans', data: bold, weight: 800 },
    ],
  });
  const image = await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toBuffer();
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/jpeg' } });
};
