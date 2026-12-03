// Revisión base compartida por los scripts que crean borradores en la D1 del CMS (cms-seed-remote, cms-migrate, cms-blog-remote).
// Las entradas que quedan en borrador nacen con una revisión SIN autor con el texto de la fuente, apuntada como borrador (igual que applySeed
// deja la de las publicadas). Sin ella, la primera edición del panel deja una sola revisión, ya con el texto nuevo, y el original no se puede
// restaurar. Sin autor no cuenta como edición en `cms-seed-remote --update-unedited`. Solo se crea a la entrada en borrador sin ninguna revisión,
// sin propietario y sin puntero de borrador (nunca a una tocada en el panel); una segunda pasada no crea nada.
import { Kysely, sql } from 'kysely';
import { ContentRepository, RevisionRepository } from 'emdash';

/** Da su revisión base a las entradas en borrador de `content` (colección → entradas con `slug`) que no tienen ninguna. Devuelve cuántas creó. */
export async function ensureBaseRevisions(db: Kysely<any>, content: Record<string, { slug: string }[]>): Promise<number> {
  const repo = new ContentRepository(db), revisions = new RevisionRepository(db);
  let created = 0;
  for (const [collection, entries] of Object.entries(content)) for (const entry of entries) {
    const item = await repo.findBySlug(collection, entry.slug).catch(() => null);
    if (!item || item.status !== 'draft' || item.draftRevisionId || item.authorId) continue;
    if ((await sql`select 1 from revisions where collection = ${collection} and entry_id = ${item.id} limit 1`.execute(db)).rows.length) continue;
    const baseRevision = await revisions.create({ collection, entryId: item.id, data: item.data });
    await repo.setDraftRevision(collection, item.id, baseRevision.id);
    created++;
  }
  return created;
}
