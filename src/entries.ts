import { getCollection, type CollectionEntry } from 'astro:content';
import { DEFAULT_LANG, LANGS, type Lang } from '@/i18n';

type Collection = 'blog' | 'proyectos';

export interface LocalizedEntry<C extends Collection = Collection> {
  entry: CollectionEntry<C>;
  /** Nombre del archivo, igual en todos los idiomas: las traducciones se enlazan por él. */
  slug: string;
  /** Idioma real del texto; difiere del pedido cuando falta la traducción. */
  lang: Lang;
}

/**
 * Entradas de la más reciente a la más antigua; los borradores solo se ven en desarrollo.
 * Si una entrada no está traducida a `lang`, se devuelve en el otro idioma.
 */
export async function getEntries<C extends Collection>(collection: C, lang: Lang) {
  const all = await getCollection(collection, ({ data }) => import.meta.env.DEV || !data.draft);
  const bySlug = new Map<string, LocalizedEntry<C>>();

  for (const entry of all) {
    const [folder, ...rest] = entry.id.split('/');
    const entryLang = LANGS.find((item) => item === folder);
    if (!entryLang || rest.length === 0) {
      throw new Error(
        `"${entry.id}" debe estar en src/content/${collection}/es/ o src/content/${collection}/en/.`,
      );
    }
    const slug = rest.join('/');
    if (entryLang === lang || !bySlug.has(slug)) {
      bySlug.set(slug, { entry, slug, lang: entryLang });
    }
  }

  return [...bySlug.values()].sort(
    (a, b) => b.entry.data.date.valueOf() - a.entry.data.date.valueOf(),
  );
}

/** Rutas de cada entrada en todos los idiomas. */
export async function entryPaths<C extends Collection>(collection: C) {
  const paths = await Promise.all(
    LANGS.map(async (lang) =>
      (await getEntries(collection, lang)).map((item) => ({
        params: { lang: lang === DEFAULT_LANG ? undefined : lang, id: item.slug },
        props: item,
      })),
    ),
  );
  return paths.flat();
}
