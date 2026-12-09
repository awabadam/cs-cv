/* ── Earlier work, 2014–2020: the archive ──
 *
 * archive.json holds the smaller projects from the Khartoum years, a few pictures each, grouped by era;
 * the bigger ones are full projects in work.json. Every archive project has a page at
 * /archive/<slug>. Its images sit beside the others (src/assets/work/ar-*.webp, clips in public/work)
 * and are in work.ts `images`. archiveFor(locale) gives the eras with their text translated (src/i18n).
 */

import data from "./archive.json";
import { localize } from "@/i18n/data";
import type { Locale } from "@/i18n/ui";
import type { Img, Kind } from "./work";

export type ArchiveProject = {
  id: string;
  slug: string;
  client: string;
  title: string;
  year: string | null;
  kind: Kind[];
  cap: string;
  imgs: Img[];
  /* Card image: one of its pieces set as a cover (scripts/covers/single-archive.cjs), in place of the first one. */
  thumb?: string;
};
export type Era = { title: string; years: string; note: string | null; projects: ArchiveProject[] };

export const archiveFor = (l: Locale): Era[] => localize(data.eras as Era[], l);

/* Every archive project in the order the archive shows them, each with its era's title. */
export const archiveProjects = (l: Locale) =>
  archiveFor(l).flatMap((e) => e.projects.map((p) => ({ ...p, era: e.title })));

/* Known brands among them, shown again beside the full projects of KNOWN (src/data/work.ts): on top of
   the archive and after those on All work. */
export const KNOWN_ARCHIVE = ["B-08", "K-55"];
