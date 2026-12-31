// Datos estructurados (https://schema.org): ayudan a Google a saber de quién es el sitio.
import type { LocalizedEntry } from '@/entries';
import { DEFAULT_LANG, localePath, textsFor, type Lang } from '@/i18n';
import { ogPath } from '@/og';
import { AUTHOR, SITE, SOCIAL } from '@/site';

const person = (lang: Lang, site: URL) => ({
  '@type': 'Person',
  '@id': new URL('/#persona', site).href,
  name: SITE.name,
  alternateName: AUTHOR.fullName,
  jobTitle: textsFor(lang).jobTitle,
  url: new URL('/', site).href,
  sameAs: SOCIAL.map(({ href }) => href),
});

/** Portada: el sitio y la persona a la que pertenece. */
export function profileLd(lang: Lang, site: URL) {
  const t = textsFor(lang);
  const url = new URL(localePath(lang, '/'), site).href;
  const author = person(lang, site);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': new URL('/#sitio', site).href,
        name: SITE.name,
        url: new URL(localePath(DEFAULT_LANG, '/'), site).href,
        publisher: { '@id': author['@id'] },
      },
      {
        '@type': 'ProfilePage',
        url,
        name: `${SITE.name} | ${t.jobTitle}`,
        inLanguage: lang,
        mainEntity: {
          ...author,
          description: t.siteDescription,
          image: new URL(ogPath(localePath(lang, '/')), site).href,
          address: { '@type': 'PostalAddress', addressCountry: 'SV' },
        },
      },
    ],
  };
}

/** Página de un proyecto o de una entrada del blog, con su ruta de navegación. */
export function entryLd({ entry, slug, lang: entryLang }: LocalizedEntry, lang: Lang, site: URL) {
  const t = textsFor(lang);
  const { collection, data } = entry;
  const path = localePath(lang, `/${collection}/${slug}/`);
  const url = new URL(path, site).href;
  const isPost = collection === 'blog';
  const trail = [
    { name: SITE.name, path: localePath(lang, '/') },
    // Los proyectos no tienen una página de listado propia.
    ...(isPost ? [{ name: t.blog, path: localePath(lang, '/blog/') }] : []),
    { name: data.title, path },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': isPost ? 'BlogPosting' : 'CreativeWork',
        [isPost ? 'headline' : 'name']: data.title,
        description: data.description,
        url,
        image: new URL(ogPath(path), site).href,
        datePublished: data.date.toISOString(),
        inLanguage: entryLang,
        keywords: data.tags.join(', '),
        author: person(lang, site),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: new URL(item.path, site).href,
        })),
      },
    ],
  };
}
