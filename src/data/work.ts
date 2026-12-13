/* ── The work: every project, in the order the index shows it ──
 *
 * work.json is generated from the design-portfolio knowledge base (projects, captions,
 * palettes, image sizes); its images live in public/work/<key>.webp, and motion pieces
 * add a clip at public/work/<key>.mp4. Three products that exist only as written case studies
 * (Vuedent, the call-coaching platform, the Saphire Dent patient app) are added here,
 * and every project with a long-form write-up in studies.ts carries it as `study`.
 * projectsFor(locale) gives the list with its text translated (src/i18n).
 */

import data from "./work.json";
import archive from "./archive.json";
import { archiveProjects } from "./archive";
import { caseStudies } from "./content";
import { studies, type Study } from "./studies";
import { narrowCovers as NARROW, systemCovers as SYSTEM } from "./covers";
import { localize, t } from "@/i18n/data";
import { localized, ui, type Locale } from "@/i18n/ui";

export type Kind = "brand" | "web" | "product" | "campaign" | "3d" | "motion" | "print" | "photo";
/* narrow: the image a phone shows instead, for a cover whose wide frame would shrink its text away;
   capNarrow: its caption, when that image shows less. */
export type Img = { img: string; cap: string; narrow?: string; capNarrow?: string };
export type Cell = Img | { stack: Img[] };
export type Section = { title: string; note: string | null; rows: Cell[][] };
export type Swatch = { hex: string; name?: string | null; source?: string };

export type Project = {
  id: string;
  num: string;
  client: string;
  title: string;
  year: string | null;
  sector: string | null;
  disciplines: string[];
  kind: Kind[];
  palette: Swatch[];
  summary: string;
  copy: { lead: string | null; text: string }[];
  facts: { k: string; v: string }[];
  link: { href: string; label: string } | null;
  cover: Img | null;
  /* Card image, when the cover would crop badly in a landscape frame. */
  thumb?: string;
  sections: Section[];
  study?: Study;
};

/* The order the filter chips take; their labels are in src/i18n/ui.ts. */
const KINDS: Kind[] = ["brand", "web", "product", "campaign", "3d", "motion", "print", "photo"];

/* Projects with a composed cover (the Behance covers recut to 4:3, and for the sites and products their
   screens set out): the products' pages show it to a phone in place of the wide system cover. */
const COVERED = [
  "ubuntu-taxi",
  "burger-chefs",
  "nenzo",
  "bespoke-clinics",
  "blue-mesh",
  "jouvence",
  "esteexpert",
  "omar-marketing",
  "yasmina-beauty",
  "omega-implants",
  "campaign-system",
  "key-visuals",
  "saphire-dent",
  "awab-design",
  "dentbazaar",
  "vuedent",
  "saphire-app",
  "call-coaching",
];

/* Every index card shows one strong element of its project, made by scripts/covers/single.cjs from
   single-specs.json; the project page still opens on its own cover. Italy Pizza, Pasgianos and Motion keep
   their cover picture or loop. */
const CARDS = [
  "saphire-dent-identity",
  "saphire-dent",
  "yasmina-beauty",
  "bespoke-clinics",
  "omega-implants",
  "campaign-system",
  "jouvence",
  "esteexpert",
  "omar-marketing",
  "awab-design",
  "dentbazaar",
  "waterboy",
  "taku",
  "ubuntu-taxi",
  "burger-chefs",
  "blue-mesh",
  "nenzo",
  "early-logos",
  "branded-equipment",
  "key-visuals",
  "boost",
  "promex",
  "sequence",
  "vuedent",
  "saphire-app",
  "call-coaching",
];

const systemCover = (id: string, l: Locale): Img => ({
  img: `pagecover-${id}`,
  narrow: `cover-${id}`,
  cap: t(SYSTEM[id], l),
  ...(NARROW[id] && { capNarrow: t(NARROW[id], l) }),
});

/* A motion piece is its poster frame (the webp) plus a clip beside it in public/work. */
export const images: Record<string, { w: number; h: number; src: string; video?: string }> = {
  /* The projects, then the archive of earlier work (archive.ts), stored the same way. */
  ...Object.fromEntries(
    Object.entries({ ...data.images, ...archive.images } as Record<string, { w: number; h: number; video?: boolean }>).map(
      ([k, v]) => [k, { w: v.w, h: v.h, src: `/work/${k}.webp`, video: v.video ? `/work/${k}.mp4` : undefined }]
    )
  ),
  /* Vuedent: its public marketing page after the redesign; the study shows the one before. */
  ...Object.fromEntries(
    (
      [
        ["hero", 1035],
        ["juggle", 1139],
        ["dash", 1222],
        ["built", 1333],
        ["pricing", 1250],
      ] as const
    ).map(([k, h]) => [`cs-vd-${k}`, { w: 2000, h, src: `/images/case-studies/vuedent/${k}.webp` }])
  ),
  /* The call-coaching platform and the patient app: rebuilds of the screens with invented data. */
  "cs-care-patient": { w: 2160, h: 1350, src: "/images/case-studies/call-coaching/care-patient.webp" },
  "cs-home-ceo": { w: 2400, h: 1500, src: "/images/case-studies/call-coaching/home-ceo.webp" },
  "cs-care-coach": { w: 2160, h: 1350, src: "/images/case-studies/call-coaching/care-coach.webp" },
  "cs-care-leaderboard": { w: 2160, h: 1350, src: "/images/case-studies/call-coaching/care-leaderboard.webp" },
  "cs-care-insights": { w: 2160, h: 1350, src: "/images/case-studies/call-coaching/care-insights.webp" },
  "cs-home-rep": { w: 2400, h: 1050, src: "/images/case-studies/call-coaching/home-rep.webp" },
  "cs-home-manager": { w: 2400, h: 1500, src: "/images/case-studies/call-coaching/home-manager.webp" },
  "cs-care-patients": { w: 2160, h: 1350, src: "/images/case-studies/call-coaching/care-patients.webp" },
  "cs-care-team": { w: 2160, h: 1350, src: "/images/case-studies/call-coaching/care-team.webp" },
  ...Object.fromEntries(
    ["welcome", "home", "estimate", "trip", "chat", "visits"].map((k) => [
      `cs-app-${k}`,
      { w: 816, h: 1770, src: `/images/case-studies/saphire-app/${k}.webp` },
    ])
  ),
  "cs-app-lp-hero": { w: 2400, h: 1500, src: "/images/case-studies/saphire-app/lp-hero.webp" },
  /* Plum Store: the concept's shots as exported from the case study, and its screens playing. */
  ...Object.fromEntries(
    (
      [
        ["cover", 1800],
        ["final-work", 1800],
        ["normal-order", 1800],
        ["didnt-place", 1800],
        ["order-held", 2391],
        ["five-checks", 1800],
        ["dispute", 2160],
        ["checkout-main", 1800],
        ["checkout-edges", 2248],
        ["a11y-spec", 2357],
        ["brand", 1800],
      ] as const
    ).map(([k, h]) => [`cs-ps-${k}`, { w: 2400, h, src: `/images/case-studies/plum-store/${k}.webp` }])
  ),
  "cs-ps-card": { w: 920, h: 690, src: "/images/case-studies/plum-store/card.webp" },
  ...Object.fromEntries(
    ["normal-order", "didnt-place", "checkout-main", "checkout-edges"].map((k) => [
      `ps-${k}`,
      { w: 1600, h: 1200, src: `/work/ps-${k}.webp`, video: `/work/ps-${k}.mp4` },
    ])
  ),
  /* Card covers at the card's 4:3: the Behance covers recut, and for the sites and products, the parts of
     each set out in order (the cover the phone opens the page with). */
  ...Object.fromEntries(
    COVERED.map((id) => [`cover-${id}`, { w: 1616, h: 1212, src: `/work/cover-${id}.webp` }])
  ),
  /* The index cards: one element each (scripts/covers/single.cjs). */
  ...Object.fromEntries(CARDS.map((id) => [`card-${id}`, { w: 1600, h: 1200, src: `/work/card-${id}.webp` }])),
  /* The same story, wide, opening each of those project pages. */
  ...Object.fromEntries(
    Object.keys(SYSTEM).map((id) => [`pagecover-${id}`, { w: 3168, h: 1440, src: `/work/pagecover-${id}.webp` }])
  ),
};

type Source = Omit<Project, "num">;

/* Products documented only as case studies; their text comes from the study itself. */
function fromStudy(
  l: Locale,
  st: Record<string, Study>,
  slug: string,
  kind: Kind[],
  cover: Img | null,
  sections: Section[] = []
): Source {
  const s = st[slug];
  const card = caseStudies.find((c) => c.slug === slug)!;
  return {
    id: slug,
    client: s.subtitle,
    title: s.category,
    year: s.year.replace(/ – /g, "–"),
    sector: null,
    disciplines: [],
    kind,
    palette: [],
    summary: t(card.description, l),
    copy: [],
    facts: [],
    link: s.url ? { href: s.url, label: s.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") } : null,
    cover,
    sections,
  };
}

const THUMBS: Record<string, string> = Object.fromEntries(CARDS.map((id) => [id, `card-${id}`]));

/* The home page shows a selection, each row a brand, a campaign, picture or loop, and a site or
   product, then my own work. Every other project is on the More projects page (/work), in the order
   of work.json, and numbered after these. */
const LEAD = [
  "saphire-dent-identity",
  "campaign-system",
  "saphire-dent",
  "yasmina-beauty",
  "motion",
  "bespoke-clinics",
  "jouvence",
  "saphire-app",
  "omega-implants",
  "key-visuals",
  "esteexpert",
  "call-coaching",
  /* my own */
  "vuedent",
  "awab-design",
  "dentbazaar",
];
/* Known brands from the Khartoum years: first on the More projects page, and on top of the archive. */
export const KNOWN = ["pasgianos", "italy-pizza"];

/* Every project in index order, its text in one language. */
function ordered(l: Locale): Source[] {
  const st = localize(studies, l);
  const list = [...localize(data.projects as unknown as Source[], l)];
  const products = [
    {
      ...fromStudy(l, st, "plum-store", ["product"], { img: "cs-ps-cover", cap: t("Plum Store, a fictional kids’ clothing shop in Dublin", l) }, [
        {
          title: t("The buyer", l),
          note: t(
            "A concept: no users, no live data. Plum Store, Orbit and Lumen are fictional; scenes, product shots and logo images are AI-generated.",
            l
          ),
          rows: [
            [{ img: "cs-ps-final-work", cap: t("10 buyer and 5 admin screens, a five-check model, and the checkout underneath", l) }],
            [
              { img: "cs-ps-normal-order", cap: t("The normal order: Plum Store sends the receipt and keeps the order page", l) },
              { img: "cs-ps-didnt-place", cap: t("“I didn’t place this order”: cancel from the receipt, before it ships", l) },
            ],
            [
              { img: "ps-normal-order", cap: t("The normal order, playing", l) },
              { img: "ps-didnt-place", cap: t("Cancelling from the receipt, playing", l) },
            ],
          ],
        },
        {
          title: t("The store team", l),
          note: null,
          rows: [
            [
              { img: "cs-ps-order-held", cap: t("Order held for review: no signed approval, so a first order over €100 waits for a person", l) },
              { img: "cs-ps-five-checks", cap: t("One badge against five checks from four parties; only one ties a person to the cart", l) },
            ],
            [{ img: "cs-ps-dispute", cap: t("A dispute: the shop sends evidence, the card issuer decides", l) }],
          ],
        },
        {
          title: t("The checkout underneath", l),
          note: null,
          rows: [
            [
              { img: "cs-ps-checkout-main", cap: t("Guest checkout, a running total, and a bank timeout you can resend", l) },
              { img: "cs-ps-checkout-edges", cap: t("Ten edge states, from a declined card to Reduce Transparency", l) },
            ],
            [
              { img: "ps-checkout-main", cap: t("The checkout, start to finish, playing", l) },
              { img: "ps-checkout-edges", cap: t("The edge states, playing", l) },
            ],
            [
              { img: "cs-ps-a11y-spec", cap: t("Accessibility spec for a declined card: the numbers are the WCAG 2.2 criteria it was checked against", l) },
              { img: "cs-ps-brand", cap: t("Plum Store: a soft mark in fuchsia and butter", l) },
            ],
          ],
        },
      ]),
      thumb: "cs-ps-card",
    },
    fromStudy(
      l,
      st,
      "vuedent",
      ["product", "web"],
      systemCover("vuedent", l),
      [
        {
          title: t("The marketing site, redesigned", l),
          note: t("The public marketing page only; the app behind the login holds patient records and stays private.", l),
          rows: [
            [{ img: "cs-vd-hero", cap: t('<a href="https://vuedent.com">vuedent.com</a> after the redesign: light, rounded, clinical blue', l) }],
            [
              { img: "cs-vd-juggle", cap: t("What a solo dentist juggles, gathered in one place", l) },
              { img: "cs-vd-dash", cap: t("The dashboard on the homepage: the day’s schedule at a glance", l) },
            ],
            [
              { img: "cs-vd-built", cap: t("Built for the practice, starting with the solo dentist", l) },
              { img: "cs-vd-pricing", cap: t("Two plans and a custom one, priced in the open", l) },
            ],
          ],
        },
      ]
    ),
    fromStudy(
      l,
      st,
      "saphire-app",
      ["product", "web"],
      systemCover("saphire-app", l),
      [
        {
          title: t("The screens", l),
          note: t("Rebuilt in HTML from the app's design with an invented patient, not captured from a phone.", l),
          rows: [
            [
              { img: "cs-app-welcome", cap: t("Welcome", l) },
              { img: "cs-app-home", cap: t("The journey, a quarter done", l) },
              { img: "cs-app-estimate", cap: t("The estimate against the cost at home", l) },
            ],
            [
              { img: "cs-app-trip", cap: t("The trip, with hotel and transfer", l) },
              { img: "cs-app-chat", cap: t("The assistant, its replies ending in next steps", l) },
              { img: "cs-app-visits", cap: t("Visits and calls", l) },
            ],
            [{ img: "cs-app-lp-hero", cap: t("The launch page the app is downloaded from", l) }],
          ],
        },
      ]
    ),
    fromStudy(
      l,
      st,
      "call-coaching",
      ["product"],
      systemCover("call-coaching", l),
      [
        {
          title: t("The screens", l),
          note: t("Rebuilt in HTML with invented patients and staff; the clinic's real calls stay private.", l),
          rows: [
            [{ img: "cs-care-patient", cap: t("One patient's file, built from every call and message", l) }],
            [
              { img: "cs-home-rep", cap: t("A coordinator's Home: who to call back, and one line to try on the next call", l) },
              { img: "cs-home-manager", cap: t("A manager's Home: one work list, each patient once, every reason as a tag", l) },
            ],
            [
              { img: "cs-home-ceo", cap: t("The CEO's Home: the week against the last, and an Ask bar", l) },
              { img: "cs-care-coach", cap: t("A coordinator's coaching: what to work on, better phrasing, what they do well", l) },
            ],
            [
              { img: "cs-care-leaderboard", cap: t("The leaderboard holds back anyone with too few calls to rank", l) },
              { img: "cs-care-insights", cap: t("What patients ask for, and what holds them back", l) },
            ],
            [
              { img: "cs-care-patients", cap: t("Patients: one row per person rather than per call", l) },
              { img: "cs-care-team", cap: t("The team: calls, handling score and high-risk conversations for each coordinator", l) },
            ],
          ],
        },
      ]
    ),
  ];
  /* A site from work.json opens on its system cover; the screenshot that was its cover leads the
     gallery instead, in the section about the site. */
  const site = (p: Source): Source => {
    if (!(p.id in SYSTEM) || !p.cover) return p;
    const lead = [p.cover];
    const title = t("The Site", l);
    const sections =
      p.sections[0]?.title === title
        ? [{ ...p.sections[0], rows: [lead, ...p.sections[0].rows] }, ...p.sections.slice(1)]
        : [{ title, note: null, rows: [lead] }, ...p.sections];
    return { ...p, cover: systemCover(p.id, l), sections };
  };
  const first = [...LEAD, ...KNOWN];
  const rank = (id: string) => (first.includes(id) ? first.indexOf(id) : first.length);
  return [...products, ...list.map(site)]
    .sort((a, b) => rank(a.id) - rank(b.id))
    .map((p) => ({ ...p, study: st[p.id] }));
}

const NUM = Object.fromEntries(ordered("en").map((p, i) => [p.id, String(i + 1).padStart(2, "0")]));

/* The portfolio cross-references chapters by number; here they point at the project page in
   the same language, and outbound links open in a new tab. */
function relink(html: string, l: Locale) {
  return html
    .replace(/<a href="#([a-z0-9-]+)">[^<]*<\/a>/g, (m, id: string) =>
      NUM[id] ? `<a href="${localized(`/work/${id}`, l)}">${ui[l].project} ${NUM[id]}</a>` : m
    )
    .replace(/<a href="http/g, '<a target="_blank" rel="noopener noreferrer" href="http');
}

const cache = new Map<Locale, Project[]>();

export function projectsFor(l: Locale): Project[] {
  const hit = cache.get(l);
  if (hit) return hit;
  /* Some images (logo lockups, photographs) carry no caption in the source data. */
  const relinkImg = (i: Img): Img => ({ ...i, cap: i.cap ? relink(i.cap, l) : "" });
  const list = ordered(l).map((p) => ({
    ...p,
    num: NUM[p.id],
    thumb: THUMBS[p.id] ?? p.thumb,
    copy: p.copy.map((c) => ({ ...c, text: relink(c.text, l) })),
    cover: p.cover && relinkImg(p.cover),
    sections: p.sections.map((s) => ({
      ...s,
      note: s.note && relink(s.note, l),
      rows: s.rows.map((r) =>
        r.map((c) => ("stack" in c ? { stack: c.stack.map(relinkImg) } : relinkImg(c)))
      ),
    })),
  }));
  cache.set(l, list);
  return list;
}

/* The disciplines a set of projects covers, in the order of the filter. */
export const kindsOf = (list: { kind: Kind[] }[]) => KINDS.filter((k) => list.some((p) => p.kind.includes(k)));

/* The home page's selection and the rest, each in index order; total counts the archive too, for the
   link to All work. */
export const groupsFor = (l: Locale) => {
  const all = projectsFor(l);
  return {
    lead: all.filter((p) => LEAD.includes(p.id)),
    more: all.filter((p) => !LEAD.includes(p.id)),
    total: all.length + archiveProjects(l).length,
  };
};

/* Plain text of a caption, for alt text and aria labels. */
export const plain = (html: string) =>
  html.replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
