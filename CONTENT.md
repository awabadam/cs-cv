# Content Documentation — Awab Elkhalil CV/Portfolio

> Last synced: 2026-11-29. Sources: CV Knowledge Base (`Nextcloud/Main vault/1 Projects/CV Knowledge Base`),
> GitHub `awabadam` + `AwabElAdam`, and local repo commit history.

## Identity
- **Full name:** Awab Elsheilkh Adam Elkhalil
- **Title on site:** Designer & Developer
- **Current positioning:** Designer and developer: graphic design (identity, campaigns, print, motion, 3D, photography) and now websites and products, designed and built end to end. The site shows the whole range side by side rather than leading with any one discipline. Multilingual, mostly with Arabic. The job titles in the experience stay the real ones. Don't state years of experience ("a decade", "10 years") in the intro or bios: the dated timeline shows it.
- **Location:** Istanbul, Türkiye — open to relocation and remote
- **Languages:** Arabic (Native), English (Full Professional), Turkish (Working)
- **Education:** B.A. Graphic Design — The Future University, Khartoum, 2014–2018

## Contact
- **Email:** awabe.adam@gmail.com
- **LinkedIn:** linkedin.com/in/awab-adam
- **Portfolio:** awab.design
- **Instagram:** @awabeladam
- **Facebook:** facebook.com/awabeladam
- **GitHub:** github.com/awabadam (second account `AwabElAdam` holds client-facing repos)
- **Behance:** behance.net/awab-elkhalil
- **500px:** 500px.com/p/AwabAdam
- **Linktree:** linktr.ee/awabelkhalil

## Professional Experience

### Web Developer & Lead Designer — Saphire Dent & Estetik World
**2025 – Present | Istanbul, Türkiye**
- Sole builder of the clinic's digital ecosystem — five production systems
- saphiredent.com: Next.js + PostgreSQL, 10 languages incl. RTL Arabic and Persian, custom CMS with 5-role RBAC,
  AI chatbot with sales analytics, AI-assisted lead management, Odoo CRM integration
- 926 commits over 18 months (verified 2026-11-29)
- Self-hosted: Docker Compose on VPS, blue-green deploys, Nginx
- GTM / GA4 / Google Ads conversion tracking

### Full-Stack Developer & Designer (Freelance) — Independent
**2024 – Present | Istanbul, Türkiye**
- Jouvence (jouvencetr.com), EsteExpert (esteexpert.clinic), Omar Marketing (omar.marketing),
  Prestij Emlak (emlak.awab.design), Zeyad Gouda portfolio
- Reusable in-house Next.js starter (auth, roles, i18n, Docker + Nginx)
- awab.design: own studio platform, 4 locales, quote builder, admin panel, 197 commits

### Lead Graphic Designer & Media Team Lead — Saphire Dent & Estetik World
**2020 – 2025 | Istanbul, Türkiye**
- Sole designer for two brands; designed both logos and all identity systems
- Art directed all social media; 200+ patient case studies a month
- Photoshop Actions automation made before/after workflow 3–5× faster
- ~30% rise in patient inquiries over the Meta campaign era (marketing-attributed)
- Grew the design team from 1 to 3; media team lead for 2 years

### Co-Founder & Creative Lead — Sequence Media Productions
**2019 – 2020 | Khartoum, Sudan** — 360° campaigns for 12+ clients; left amicably

### Lead Graphic Designer — Tenchologya
**2019 – 2020 | Khartoum, Sudan** — led designers + motion artist; first hand-coded landing pages

### Graphic Designer — Boost Sudan
**2018 – 2019 | Khartoum, Sudan** — 100+ social ads, template standardisation

### Graphic Designer — icare-net
**2016 – 2018 | Khartoum, Sudan** — first role; logos, print, first web and app UI

## Expertise

### Design
Brand Identity Systems · Editorial & Publication Design · Typography & Type Setting ·
UI/UX & Digital Product Design · Motion Graphics & Animation · Art Direction & Photography ·
Packaging & Print Production

### Technical
Next.js, React & TypeScript · Tailwind CSS & Design Systems · Three.js & WebGL ·
PostgreSQL, Prisma & Drizzle · Expo & React Native · AI Chatbots & Content Pipelines ·
Arabic-First i18n & RTL · Docker, Dokploy & VPS Deployment · Nginx, CI/CD & Blue-Green Deploys ·
GA4, Tag Manager & Google Ads · Adobe Suite, Figma & Blender

**Method:** spec-first delivery with AI coding agents — writes the spec, directs and reviews the
implementation, tests and deploys. Framing rule from the KB: *method, not skills deficit.*

## Work (26 projects)

The project index, captions and images come from the portfolio knowledge base
(`CV Knowledge Base/web-portfolio`, see its `SCHEMA.md`). `src/data/work.json` and `src/assets/work/*.webp`
are generated from it; regenerate after changing the knowledge base. Motion pieces add a silent H.264
clip at `public/work/<key>.mp4` (720 px short side), with the webp as its poster frame. Images go in
`src/assets` so the build can resize them; clips stay in `public` and are served as they are. Excluded from the
site, as in the print portfolio: `lp-implant-03`, `lp-implant-07`, `lp-mobile2`, `ads-smile-more` (patient
imagery). Sarı Dental is left off the site at the owner's request; it stays in the knowledge base.

Order: the home page shows a selection (`LEAD` in `src/data/work.ts`), each row of three a brand, a campaign,
picture or loop, and a site or product, then my own products. The known brands of the Khartoum years (`KNOWN`)
come next, then everything else in the order of `work.json`; the "Project NN" numbers, the "Next" links on each
project page and the cross-links follow it.
01 Saphire Dent Brand Identity · 02 Campaign System · 03 Saphire Dent Main Site · 04 Yasmina Beauty · 05 Motion ·
06 Bespoke Clinics · 07 Jouvence · 08 Saphire Dent Patient App · 09 Omega Implants · 10 Key Visuals · 11 EsteExpert ·
12 Call Coaching Platform · 13 Vuedent · 14 awab.design · 15 DentBazaar · 16 Pasgianos · 17 Italy Pizza · 18 Omar
Marketing · 19 WATERBOY · 20 TAKU · 21 Ubuntu Taxi · 22 Chef's Burger & Crepe · 23 Blue Mesh · 24 Nenzo · 25 Early
Logos · 26 Branded Equipment · 27 Boost · 28 Promex · 29 Sequence.
All work (`/work`) shows everything: the 29 projects in that order, with the known archive brands (`KNOWN_ARCHIVE`
in `src/data/archive.ts`: Hala 96 FM, La Taste) after Italy Pizza, then every other archive project, in one grid
with filter chips. The archive (`/archive`) opens on the known brands, Pasgianos, Italy Pizza, Hala 96 FM and
La Taste, then the eras. The filter chips run brand, web, product, campaign, 3D, motion, print, photo. A motion cover loops on its index card too.

Vuedent, the call-coaching platform and the patient app have no board set; they are built from their case studies in
`src/data/work.ts`. Their screens are HTML rebuilds with invented data (from the claude.ai artifacts), never
captures of the live systems.

Index cards listed in `COVERED` (`src/data/work.ts`) show a composed cover in place of the project's own cover
(`src/assets/work/cover-<id>.webp`, 1616×1212). Most are the Behance covers cut to 4:3. The products and sites in
`src/data/covers.ts` (the call-coaching platform, Vuedent, the patient app, Saphire Dent Main Site, awab.design,
DentBazaar, Jouvence and EsteExpert) get a system cover instead: a headline that says what the thing is, then its
parts as a chain of its own screens joined by curves, in the order someone meets them. The card takes a 4:3 cut with
three steps; the project page opens on a wide cut with up to four (`pagecover-<id>.webp`, 3168×1440), and a phone
gets the 4:3 cut there too, since the wide one would shrink its text away (`narrow` on the cover, `Pic.astro`);
where that cut keeps a step fewer, a shorter caption leaves the step out too (`narrowCovers` in `covers.ts`). Where a window is too short
for the wide cut, it narrows to fit rather than cropping its words. Like
the diagrams, the covers are English in every language; their captions, in `covers.ts`, are translated. The cover a
project had before now opens its gallery. The call-coaching cover uses only its anonymised screens.
The system covers and the patient-app hero tile are drawn by `scripts/covers/` (`system.cjs` with `specs.cjs`, and
`hero.cjs`, which keeps the gold version as `gold`); headless Firefox renders them, and each script says how at its head.
The screens of Jouvence, EsteExpert, awab.design, Vuedent and Saphire Dent Main Site were captured afresh in November
2026 from the live public pages (desktop and phone; no admin, tenant, demo or lead screens), and they replace the
older ones on the covers and the project pages. Omar Marketing keeps its Behance cover. Patient photos on the Saphire
Dent landing pages are blurred, the partner-hospital photo is painted out of EsteExpert, and the Jouvence VIP archive
is not shown.

DentBazaar is offline while the project is paused, so its page carries no link; its screens are of seeded demo data.

The call-coaching platform is anonymous at the owner's request: no client, product name or URL anywhere on the
site or in this repo (it is public), and the brand marks are painted out of its screens. No other study, no
experience entry and not the About story mentions it.

### Case studies (long-form, `src/data/studies.ts`)

Numbered in the order the grid shows them (the numerals are data only, not rendered).

| # | Slug | Subject | Category | Year |
|---|---|---|---|---|
| I | `call-coaching` | Call Coaching Platform (anonymous) | Product Design · AI | 2026 |
| II | `vuedent` | Vuedent | Product Design · SaaS | 2025 – 2026 |
| III | `saphire-app` | Saphire Dent Patient App | Mobile Product Design | 2026 |
| IV | `saphire-dent` | Saphire Dent & Estetik World | Web Product & Brand | 2020 – Present |
| V | `awab-design` | awab.design | Web Product Design | 2024 – Present |
| VI | `jouvence` | Jouvence Medical Aesthetic | Web Design & Development | 2025 – 2026 |
| VII | `esteexpert` | EsteExpert Clinic | Web Design & Development | 2026 |
| VIII | `omar-marketing` | Omar Marketing | Web & Motion | 2026 |
| VI | `ferah-ux` | Ferah · UX (concept) | UX Research & Service Design · Concept | 2026 |
| VII | `ferah-ui` | Ferah · UI (concept) | UI & Design System · Concept | 2026 |

Each renders under the work on `/work/<slug>`. `/case-studies/<slug>` redirects there (308).

**Verified commit counts (2026-11-29):** Saphiredent 926 · call-coaching platform 367 · vuedent 310 ·
portfolio (awab.design) 236 · JOUVENCE 37 · Estexpert 31 · dentbazaar 239 of 285 (the rest are another
developer's; mine run February to July 2026) · Saphire-app 104 and patient-portal 136 (2026-09-23). saphiredent.com serves ten
languages (ar, de, en, es, fa, fr, it, pl, ru, tr) as of 2026-11-29.

## Claims to handle carefully
From the KB case-study draft — do not harden these without verification:
- ~30% inquiry increase is marketing-attributed, not solely causal
- 200+ case studies/month and 3–5× photo speedup are self-reported
- Patient portal is paused pre-launch. The mobile app was internal distribution (KB); its launch page (Oct 2026)
  offers an Android download and the case study says it ships to Android first — confirm it is public before
  calling it launched
- Client naming and any admin/dashboard screenshots need written client permission

## Story Arc
1. **2016 — Khartoum:** first design job at icare-net, first contact with web design
2. **2018–2019:** Boost Sudan, then leading teams at Tenchologya
3. **2019:** co-founded Sequence Media Productions
4. **2020 — Istanbul:** joined Saphire Dent as sole designer for two brands
5. **2020–2025:** built both brands: logos, identity, social, ads, photography, team
6. **2024:** first sites shipped solo as a developer; freelance practice begins
7. **2025–2026:** web developer & lead designer; five products live around one clinic

## Typeface
- **Zalando Sans** (variable, 200–900, with italics), almost all of it at 400: hierarchy comes from size, uppercase and grey rather than weight. Headlines are uppercase with tight leading (1.08) and tracking (−0.01em); navigation and section labels are 12px uppercase.
- **DM Mono** for numbers, dates and small labels.
- **IBM Plex Sans Arabic** (400, 500) for Arabic text on the Arabic pages. Latin text on those pages stays in Zalando Sans.
- All three are fetched from Google Fonts at build time and served from the site (SIL Open Font License).
- Spacing: a 20px page edge (12px on a phone), section labels above a hairline with 60px below, and about 160px between sections.

## Design Direction
- Work first: the home page opens on three upright pictures side by side (two on a phone), one of each kind of work: the Yasmina Beauty mark on roses (a phone shows the rose panel from the colour sheet instead, `hero-yasmina-beauty.webp`, where the wordmark fits the thinner tile), the patient app (`src/assets/work/hero-saphire-app.webp`, 1260×2240: its welcome and estimate screens and the journey card lifted off the home screen, in front of a gold sun on dark brown) and the helix loop from the Motion project, each over its caption and linking to its project. `MIX` in `src/pages/[...lang]/index.astro` picks them; `HERO = "motion"` there brings back three Blender loops from the Motion project instead, picked by `LOOPS`. Then the project grid; a project page opens on its title and text, then its cover. Both run the full width of the window, short of the 20px page edge; the hero is a screen high less the same gap above and below (4:5 on a phone).
- Motion: one curve almost everywhere, an exponential ease-out (`--ease` in `global.css`) that starts fast and settles slowly. It covers link and button colours, the card hover zoom, pictures fading in as they load, cards rising back in when the grid is filtered, the image viewer, page-to-page fades and Lenis scrolling. On top of that: a project card (or the hero) grows into the cover of the page it opens and shrinks back on the way back, on a slower curve that eases in as well as out so the eye can follow it (every browser with view transitions, Firefox included, since pages change in place through Astro's router); headlines rise a line at a time out of a mask; pictures open out of a tighter crop as they scroll in, a beat apart; and the opening picture draws in and rounds off as the page scrolls past it. Reduced-motion settings turn it all off.
- No decoration competing with the images: neutral greys, one typeface, thin rules. The case-study diagrams are drawn the same way: rounded boxes on thin rules, connectors that always curve, and ink kept for the words. They alone add colour, a few soft hues washed into the boxes (lighter in the dark), each with one job in a figure. In the flow figures (call coaching, Vuedent): sources blue, the plumbing violet, decisions and the model's stages amber, what reaches a person green, what is refused or wrong rose, and a connector takes the colour of where it leaves. In the two maps (Saphire Dent, awab.design) the hues only tell the products apart.
- Images keep their own aspect ratios in justified rows; any image opens a full-screen viewer.
- On a wide screen (xl) a project's text takes the narrower column and its facts spread over two columns in the wider one beside it. A case study's screens and diagrams sit in that wider column beside the section they belong to, and whichever side is shorter stays in view while the other scrolls; narrower, they follow their section.
- Light and dark mode follow the system setting by default; the sun/moon button in the header flips to the other one, remembered per browser, and flipping back to the system's choice returns to following it.
- The header lies flat across the top of the page; once the page scrolls it draws in to a floating frosted pill, clear of the top and sides. On a phone the section links fold away behind a Menu button, and the pill opens out into a card with them in large type. Language is a small menu (EN ▾) beside the theme button.
- Below the work, the CV follows the same language as the top of the page: an uppercase two-tone statement opens About and Contact, the portrait sits beside the statement and the story told one city at a time, experience is numbered rows, skills are set large and run on, every other way to reach me (city, profiles; no phone number) sits under the email in one even grid of hairline cells, and blocks of text float up as they scroll in.
- The footer shows the time in Istanbul, large, beside London, New York, Dubai and Tokyo with their difference from Istanbul (set in the visitor's browser), and a link back to the top. A round back-to-top button also comes up in the corner once the page is a screen down, and steps aside at the footer.
- English, Arabic and Turkish. The Arabic and Turkish text is machine-translated and needs a native read, especially the claims above and the Arabic spelling of the name (أواب الخليل). Case-study diagrams stay in English.
- Favicon: an "AE" monogram, drawn from Switzer Bold (the site's earlier typeface) (public/icon.svg, favicon.ico, apple-icon.png), inverting with the system colour scheme.

Italy Pizza: Awab designed the packaging and the menus, not the logo. An agency redesigned the brand in 2018;
the page credits it and shows no logo or identity work as Awab's (the identity presentation pages and the logo
sketches stay off it). Pasgianos and Italy Pizza gained images in December 2026 from the Career Retrospective
folders, under the archive's privacy rules (no faces, no private details); they were added to `work.json`
directly, so `convert.py` in the archive source no longer matches them and should not be rerun against HEAD.

Ferah (December 2026) is a self-initiated concept in two projects, UX and UI, built like Plum Store from their
studies (`ferah-ux`, `ferah-ui` in `studies.ts`). Boards are the Behance exports at 2400 x 1500; the two loops
(`public/work/fe-*.mp4`) are 3D renders of the real screens. Ferah, its patients and staff are fictional and all values
are example data; scenes are AI-generated with the real screens placed on them. The audit numbers on the UX page come
from the project's own audit of 16 public products (13 Dec 2026). Text is English only for now.
