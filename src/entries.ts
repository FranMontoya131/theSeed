import { getCollection } from 'astro:content';

/** Entradas de la más reciente a la más antigua; los borradores solo se ven en desarrollo. */
export async function getEntries<C extends 'blog' | 'proyectos'>(collection: C) {
  const entries = await getCollection(
    collection,
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
