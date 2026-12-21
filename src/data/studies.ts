/* Long-form case-study write-ups, shown under the work on /work/[slug]. */

export type Study = {
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  url?: string;
  facts: { label: string; value: string }[];
  stats?: { value: string; label: string }[];
  quote: string;
  lede: string;
  sections: {
    heading: string;
    body: string;
    plate?: { src: string; alt: string; caption: string; w: number; h: number };
  }[];
  /* Drawn in CaseStudyDiagrams.tsx: the first, with no id, is the study's own and also its card cover. */
  diagrams?: { id?: string; after: number; caption: string }[];
};

export const studies: Record<string, Study> = {
  "plum-store": {
    number: "V",
    title: "What Is Left for the Shop to Design",
    subtitle: "Plum Store",
    category: "Product Design · Concept",
    year: "2026",
    role: "Product designer",
    url: "https://www.behance.net/gallery/259896241/When-an-AI-buys-what-is-left-for-the-shop-to-design",
    facts: [
      { label: "Type", value: "Concept. No users, no live data" },
      { label: "Timeline", value: "December 2026 · self-initiated" },
      { label: "Brands", value: "Plum Store, Orbit and Lumen are fictional" },
      { label: "Made", value: "10 buyer and 5 admin screens, a five-check model, and the checkout underneath" },
      { label: "Images", value: "Scenes, product shots and logo images are AI-generated (Nano Banana, Dec 2026)" },
      { label: "AI assistance", value: "Claude (Anthropic) helped draft the copy and build the pages. The decisions are mine" },
    ],
    stats: [
      { value: "17%", label: "of European AI users use AI at checkout (Deloitte Netherlands, July 2026)" },
      {
        value: "31%",
        label: "open to leaving the final purchase to AI, against 47% not willing (Deloitte Netherlands, July 2026; base not stated)",
      },
      {
        value: "19%",
        label: "of US shoppers who abandoned a checkout didn’t trust the site with their card (Baymard Institute, updated Oct 2026)",
      },
    ],
    quote: "Design what the shop controls, and say plainly what it doesn’t.",
    lede: "Plum Store is a fictional kids’ clothing shop in Dublin. I designed what it still owns when an assistant buys. Assistants approve and pay in their own app, and the shop still owns everything after. So I followed one order, designed what the shop controls, and labelled what it doesn’t.",
    sections: [
      {
        heading: "The Yes Moved Out of the Shop",
        body: "Shoppers are starting to let assistants pay. ChatGPT Wallet (US only, November 2026) confirms with Face ID or a fingerprint, then sends shoppers to the merchant for everything after. Approval and spending limits now live in the assistant’s app. In this study the assistants are Orbit and Lumen, both fictional.",
      },
      {
        heading: "One Order, Start to Finish",
        body: "The study follows order EU-20418, from approval to free returns. After the yes, the shop is the source of truth: the receipt comes from Plum Store and names the assistant that placed the order, Plum Store keeps the order page, and the shopper can cancel from the receipt until it ships.",
      },
      {
        heading: "There Is No Single Verified Flag",
        body: "Up to five checks come from four parties, and only one of them ties a person to the cart. So the store team sees each check on its own: a normal order, plus a channel tag and a Verification column. “Not provided” isn’t “failed”. Every status is an icon plus a word, never colour alone (WCAG 2.2, 1.4.1).",
      },
      {
        heading: "Hold, Don’t Block",
        body: "With no signed approval, a first order over €100 waits for a person. When a charge is disputed, the shop sends evidence and the card issuer decides; card networks haven’t said how they weigh a signed approval. Six calls came out of it: design what the shop controls, the receipt comes from the shop, “not provided” isn’t “failed”, hold, don’t block, cancel until it ships, and never colour alone. Four of them have a cost.",
      },
      {
        heading: "The Checkout Underneath",
        body: "Under all of it is the checkout the shop still runs: guest checkout, a running total, and a bank timeout you can resend, with ten edge states from a declined card to Reduce Transparency. The project started as a checkout UI and became a question of responsibility.",
      },
    ],
  },
  "ferah-ux": {
    number: "VI",
    title: "What a Clinic Owes a Patient After the Flight Home",
    subtitle: "Ferah · UX",
    category: "UX Research & Service Design · Concept",
    year: "2026",
    role: "Product designer",
    facts: [
      { label: "Type", value: "Concept. Desk research only, no users tested yet" },
      { label: "Timeline", value: "December 2026 · self-initiated" },
      { label: "People", value: "Ferah, Hannah Price, Noura Al-Qahtani and the clinic team are fictional" },
      { label: "Made", value: "An audit of 16 products, journeys, user flows, a service blueprint, rules and a test plan" },
      { label: "Not yet reviewed", value: "250 Arabic strings, 6 Turkish screens and 39 clinical statements" },
      { label: "Images", value: "The opening room photo is AI-generated" },
      { label: "AI assistance", value: "Claude (Anthropic) helped draft the copy, make the scene and build the pages. The decisions are mine" },
    ],
    stats: [
      { value: "0 of 7", label: "clinics and marketplaces showed a plan or consent before travel (my audit of 16 public products, December 2026)" },
      { value: "1", label: "product handed over records for the patient’s dentist at home" },
      { value: "1 of 16", label: "products had Arabic done fully" },
    ],
    quote: "Products are strongest at the first contact and weakest at the written commitment before travel and the care after the patient flies home.",
    lede: "Ferah is a fictional dental clinic in Şişli, Istanbul, for people who live in the city and people who fly in from the UK, Europe and the Gulf. I asked one question: what does a clinic owe a patient after they fly home? The answer shaped a patient app in English and Arabic and the staff dashboard behind it. This half is the research and the structure; the screens are in the UI half.",
    sections: [
      {
        heading: "The Two Thin Ends",
        body: "I audited 16 public products: Istanbul clinic sites, marketplaces, local booking sites and staff software. They handle the first contact well. Two stages are thin. Before travel, 0 of the 7 clinics and marketplaces where it applies showed a plan or consent document, and prices were mostly “from” ranges. After the flight home, “remote support” usually had no channel, hours or escalation path, and only one product handed over records for the patient’s dentist at home. Arabic was present in 7 of 16 and done fully in one.",
      },
      {
        heading: "A Plan You Can Hold",
        body: "Hannah, a fictional patient from Leeds, can look around first: two screens to the app as a guest, down from fifteen. “Get a plan” asks each question when it is needed, names the dentist who reviews her photos and says when they reply. The plan is a trip timeline with the price beside each trip, versioned when her X-rays change it, with the deposit and refund terms and a plain consent explainer before she pays or signs.",
      },
      {
        heading: "After the Flight Home",
        body: "At home she has a named dentist, a reply time, a day 3 check-in and records she can hand on. “Something feels wrong” is always on Home and leads with the reply promise, four working hours, which is Ferah’s own aim and not a rule. The dental chart never mirrors, and sharing it with her dentist at home is her choice.",
      },
      {
        heading: "Where You Live Decides What You See",
        body: "Turkish rules limit prices and testimonials in promotion aimed at local residents, so the second screen asks where you live. Someone in Türkiye sees the same app without prices or reviews; Ferah takes the cautious reading.",
      },
      {
        heading: "Behind the Screens",
        body: "The service blueprint ties each patient screen to the staff work and the clinic system behind it. Ferah plugs into the clinic’s existing CRM, practice software and ERP and owns only the gap between them. Nothing about a guest enters the CRM until they send photos or save their progress to send a message.",
      },
      {
        heading: "Not Tested Yet",
        body: "None of this has met a patient. The test plan is written: two usability sessions, one before treatment and one after, interviews with 5 patients and 1 or 2 staff, 20 minutes each with written consent, and three reads before anything ships, by native Arabic and Turkish readers and one dentist.",
      },
    ],
  },
  "ferah-ui": {
    number: "VII",
    title: "One Visual System in English and Arabic",
    subtitle: "Ferah · UI",
    category: "UI & Design System · Concept",
    year: "2026",
    role: "Product designer",
    facts: [
      { label: "Type", value: "Concept. No users tested yet" },
      { label: "Timeline", value: "December 2026 · self-initiated" },
      { label: "Made", value: "46 app screens in English, 27 in Arabic, 6 in Turkish and 11 dashboard screens on one design system, Ferah Mono" },
      { label: "Data", value: "Names, prices, reviews and dashboard values are example data" },
      { label: "Images", value: "Lifestyle scenes are AI-generated (Magnific and Gemini); the screens on them are the real design. The printed plan and the two loops are 3D renders of the real screens" },
      { label: "Credits", value: "Tooth outlines by dododentist.com · Photos: Unsplash (Anna Berdnik, benjamin lehman) · Dashboard patterns inspired by Bdentist by Nina on Behance" },
      { label: "AI assistance", value: "Claude (Anthropic) helped draft the copy, make the scenes and build the pages. The decisions are mine" },
    ],
    stats: [
      { value: "46", label: "patient app screens in English" },
      { value: "27", label: "in Arabic, mirrored, with Western digits" },
      { value: "11", label: "clinic dashboard screens on the same system" },
    ],
    quote: "Blue means it’s your turn. Everything else is black, grey and white.",
    lede: "The UI half of Ferah, a fictional dental clinic in Şişli, Istanbul: a patient app in English and Arabic, a Turkish resident sample, and a clinic dashboard, all on one monochrome design system, Ferah Mono. Black, greys and white cards keep the screens quiet so the one colour can do its job.",
    sections: [
      {
        heading: "One Colour, One Job",
        body: "Blue marks your turn and links, and nothing else. Today’s task sits in the single blue panel; every other surface is black, grey or white. Status is shown by fill, stroke or pattern as well as colour, so it still reads for people who can’t tell colours apart.",
      },
      {
        heading: "Mirrored, Except the Chart",
        body: "The 27 Arabic screens mirror the layout, keep Western digits and put the currency last. The wording stays neutral until the patient signs up, then the app speaks to her in the feminine. One thing never mirrors: the dental chart is drawn as you face the patient, so her left stays left in every language.",
      },
      {
        heading: "The Plan as a Trip Timeline",
        body: "The plan is laid out as trips: what happens on each, what it costs beside it, and the healing time at home between them, set by the dentist. Each version says what changed after the X-rays and needs the patient’s approval before it replaces the last.",
      },
      {
        heading: "Who Replies, and When",
        body: "“Something feels wrong” leads with who replies and how soon, shows the clinic hours in both time zones, and says what to do outside them. The same promise runs through the clinic side: every message in the aftercare inbox shows how long it has waited, and in which language.",
      },
      {
        heading: "The Clinic Side",
        body: "Eleven dashboard screens keep the app’s promises: six morning questions on Today, every patient in one table with their journey rail, the aftercare inbox, and a five-surface clinical chart in FDI notation.",
      },
    ],
  },
  "saphire-dent": {
    number: "IV",
    title: "From the Logo to the Lead",
    subtitle: "Saphire Dent & Estetik World",
    category: "Web Product & Brand",
    year: "2020 – Present",
    role: "Lead Designer, Media Team Lead, then Web Developer",
    url: "https://saphiredent.com/en/",
    facts: [
      { label: "Client", value: "Saphire Dent & Estetik World" },
      { label: "Engagement", value: "Design from 2020 · Code from 2025" },
      { label: "Disciplines", value: "Product design, identity, full-stack" },
      { label: "Platform", value: "Next.js · PostgreSQL · Odoo CRM" },
      { label: "Languages", value: "Ten, including RTL Arabic and Persian" },
      { label: "Scale", value: "926 commits · May 2025 to November 2026" },
    ],
    stats: [
      { value: "926", label: "commits over eighteen months" },
      { value: "10", label: "languages, two of them right-to-left" },
      { value: "6 → 1", label: "savings figures, made into one" },
      { value: "5 → 1", label: "implant pages, made into one component" },
    ],
    diagrams: [
      {
        after: 3,
        caption: "What I built around one clinic, from the site to the print",
      },
    ],
    quote: "A version that brings more leads but worse ones is a loss.",
    lede: "Most of Saphire Dent's patients meet the clinic on a phone, through an ad, in their own language, from another country. I designed the brand they see from 2020. From 2025 I built what the ads lead to: a site in ten languages, a landing page for each campaign, and the lead pipeline that hands a patient to a coordinator. I designed it, built it and run it alone.",
    sections: [
      {
        heading: "Who It Is For",
        body: "Three groups use it. Patients choosing treatment abroad, who mostly arrive from paid ads on a phone, in French, Spanish, Italian, English or Arabic. The clinic's coordinators, who answer around the clock on WhatsApp and email and work in the CRM. And management, who own every claim the pages make. The goal was more qualified leads from the same ad spend, with a rule attached: a version that brings more leads but worse ones is a loss.",
      },
      {
        heading: "Landing Pages, Designed With the Owner",
        body: "Each ad campaign lands on its own page, and in October 2026 I rebuilt them as one system. I designed it section by section with the clinic's owner, on a workbench page inside the site, and we settled on eight sections in a fixed order: the offer and the form, credentials, proof, the options and their prices, how it works, the team, questions, and a last call. The rules came before the pixels. The first form field sits on the first phone screen, checked at 360 by 740. There is no navigation to wander off through and no scroll-reveal animation, and gold is only ever a flat accent. Five copies of the implant page that had drifted apart became one shared component, about 6,700 lines lighter, and one registry now decides which languages each page is served in, so an English page no longer turns up inside an Arabic layout. The Istanbul implants quiz is not offered in Turkish at all: its premise, travel and save against prices at home, does not hold for someone who already lives there.",
      },
      {
        heading: "One Set of Claims",
        body: "A site in ten languages had drifted into saying different things. Six savings figures were spread across 384 strings, while the prices behind them worked out at 68 to 87 percent; the warranty appeared in three terms; some counts had no source. I brought it down to one figure, up to 80 percent on the site and 70 on the ad pages to match the ads, and one warranty, seven years for new patients, and took out what could not be checked. Under health-tourism advertising rules, patient reviews came off the main site and undated before-and-after photographs were hidden. A claim the clinic cannot stand behind costs more than it converts.",
      },
      {
        heading: "The Platform Underneath",
        body: "saphiredent.com is Next.js and PostgreSQL, in ten languages with Arabic and Persian right-to-left, and a custom CMS behind five roles that also sets the prices the cost comparison shows. Every lead is kept on the site before it goes to the Odoo CRM, and the push is fail-open: if the CRM is down, the lead stays and an alert goes out, because a lost lead costs more than a late one. A repeat submission within fifteen minutes is caught, and the ad click stays with the lead so conversions can be reported back to Google Ads. A lead's heat comes from plain rules on budget, urgency and interest, so a coordinator can see why it is hot. A chat assistant answers around the clock and hands over to a person, or to WhatsApp whenever it fails or reaches its limit; its injection filter avoids word lists, because injection is a dental term. It runs self-hosted on Docker as two instances, so a release switches over without downtime.",
        plate: {
          src: "/work/site-saphiredent-ar.webp",
          alt: "saphiredent.com in Arabic: the homepage hero mirrored right-to-left, with the clinic's figures and the offer button",
          caption: "The Arabic homepage, one of ten languages, mirrored right-to-left",
          w: 2000,
          h: 1042,
        },
      },
      {
        heading: "Before the Code: the Brand",
        body: "I joined in November 2020 as the only designer for two brands, Saphire Dent and Estetik World, and built both identities: the logos, the guidelines, and the system that carried them across social, print and advertising. As media team lead I art-directed the campaigns and ran a standardised before-and-after pipeline that produced 200+ patient case studies a month, retouched with care for the people in them; Photoshop Actions made it three to five times faster. Patient inquiries rose roughly 30% over the campaign era, and I grew the team from one designer to three. The brand has its own chapters here. It is why the site could look like the clinic from its first page.",
      },
      {
        heading: "The Result",
        body: "926 commits from May 2025 to November 2026, all of them mine, on top of five years of the brand. The site and its landing pages carry the clinic's paid traffic in ten languages, and the patient app has its own case study here. Design since 2020, code since 2025, and still engaged.",
      },
    ],
  },
  "saphire-app": {
    number: "III",
    title: "A Clinic in the Patient's Pocket",
    subtitle: "Saphire Dent Patient App",
    category: "Mobile Product Design",
    year: "2026",
    role: "Designer & Developer",
    facts: [
      { label: "Client", value: "Saphire Dent" },
      { label: "Platform", value: "Expo · React Native · NativeWind" },
      { label: "Languages", value: "Six, including RTL Arabic" },
      { label: "Privacy", value: "KVKK, medical data on the device" },
      { label: "Launch page", value: "Static Astro, a pinned scroll story" },
      { label: "Scale", value: "104 commits · June to July 2026" },
    ],
    stats: [
      { value: "104", label: "commits in six weeks" },
      { value: "6", label: "languages, incl. RTL Arabic" },
      { value: "4.6:1", label: "contrast for gold text, up from 2.4:1" },
      { value: "1", label: "tap to the assistant, from any screen" },
    ],
    quote: "Every reply ends in something the patient can do next.",
    lede: "A patient flying to Istanbul for treatment has to trust a clinic two thousand miles away before they have met anyone in it. The app walks them from their concerns, medical details and photos to a free estimate, plans the trip around it, and keeps the clinic one message away.",
    sections: [
      {
        heading: "The Flow",
        body: "The app follows the order a patient actually decides in: what bothers them, the medical details a dentist needs, a few guided photos, then an estimate against what the same treatment costs at home. The trip comes next, with hotel and transfer, and only then a visit or a call. Every step is one screen with one decision, so a nervous patient is never asked for everything at once.",
      },
      {
        heading: "An Assistant That Knows Its Limits",
        body: "The assistant is one tap away from every screen. It is given the patient's progress as hidden context, but under KVKK, Turkey's data protection law, it never receives their medical notes, phone number or email. Every reply ends in action chips (plan my trip, book a call) so a question turns into a next step rather than a dead end. Each patient is graded hot, warm or cold on the device by rules anyone at the clinic can read, and the grade arrives in the coordinator's notification email.",
      },
      {
        heading: "Gold That Can Be Read",
        body: "The brand gold reads at about 2.4:1 on white, well under what text needs. I kept it for surfaces and buttons and added a deeper gold for text at about 4.6:1, so the app still looks like the clinic and every word passes. Forms for a visit or a call open with sensible choices already made, so most patients confirm rather than fill in.",
      },
      {
        heading: "The Launch Page",
        body: "The app ships to Android first, so it needed a page to download it from. I built it in static Astro in October 2026 as a pinned scroll story, one chapter for each thing the app does: estimate, trip, chat, visit. Three AI agents built it under my direction, one for the story, one for the motif and one for checking every claim against the app, each owning its own stylesheet so their work could not collide.",
        plate: {
          src: "/images/case-studies/saphire-app/lp-visit.webp",
          alt: "A chapter of the launch page: the visit booking screen on a phone beside the copy that explains it",
          caption: "The launch page, one chapter for each thing the app does",
          w: 2400,
          h: 1500,
        },
      },
      {
        heading: "The Result",
        body: "104 commits over six weeks, in six languages with Arabic mirrored right-to-left. The screens shown here are rebuilt in HTML from the app's design with an invented patient, not captured from a phone, so no real patient's details appear.",
      },
    ],
  },
  "call-coaching": {
    number: "I",
    title: "Teaching a Clinic to Hear Itself",
    subtitle: "Call Coaching Platform",
    category: "Product Design · AI",
    year: "2026",
    role: "Product Designer & Developer",
    facts: [
      { label: "Client", value: "A dental tourism clinic — internal system" },
      { label: "Users", value: "Coordinators, team leads, managers, marketing, the CEO" },
      { label: "Platform", value: "Next.js · PostgreSQL · job queue and worker" },
      { label: "Models", value: "Deepgram and OpenAI behind one interface" },
      { label: "Languages", value: "English, Turkish, Arabic, French" },
      { label: "Scale", value: "367 commits · August to November 2026" },
    ],
    stats: [
      { value: "367", label: "commits in sixteen weeks" },
      { value: "17", label: "design specs" },
      { value: "8 → 6", label: "items on the rail, in three groups" },
      { value: "9", label: "built-in roles, grown from three" },
    ],
    diagrams: [
      { after: 8, caption: "The pipeline — from recording to coaching under the turn" },
      { id: "cost", after: 8, caption: "Filed for nothing, read on request — where a call starts to cost" },
      { id: "quotes", after: 9, caption: "No quote, no claim — every note is checked against the transcript" },
      { id: "speakers", after: 9, caption: "The same outbound call under the old rule and the new one" },
      { id: "rail", after: 3, caption: "The rail before and after: up to eight items in no order, then six in three groups" },
      { id: "order", after: 4, caption: "The call page’s reading order, before and after" },
      { id: "homes", after: 5, caption: "Where each role lands, before and after" },
      { id: "access", after: 6, caption: "Access by area and reach, as the nine built-in roles ship" },
      { id: "colours", after: 7, caption: "Three colours, three jobs — the call page after the redesign" },
    ],
    quote: "The app is organised around tables in the database, not jobs people do.",
    lede: "A dental tourism clinic lives or dies on phone calls, made in several languages by coordinators nobody has time to listen to. I designed and built the internal product that files every call and WhatsApp thread, reads the ones worth reading, and hands back coaching under the exact turn it is about. This is mostly the story of its design: an audit of my own app, a structural redesign written one day and built the next, a home for each job, and colours that each mean one thing.",
    sections: [
      {
        heading: "Who It Is For",
        body: "Coordinators work the phones and WhatsApp in the evening, calling patients abroad. Their job is the call in front of them: who to ring back tonight, what was said last time, and how to say it better. A manager’s job is which calls, whose, and what pattern. Marketing wants to know what patients ask, never who asked. The CEO wants the week against the last. The first spec, written with a deck for management before any code, named three kinds of user. By November the product had nine built-in roles, and each wanted something different from the same calls.",
      },
      {
        heading: "Critiquing My Own Product",
        body: "By October the product worked and was hard to use. I reviewed all fifteen of its routes against Nielsen’s ten heuristics, in two independent passes, with a detector for common interface faults beside them. It scored 21 out of 40, with the lowest mark, a 1, for flexibility and efficiency. Nine of the fifteen routes were the same stock skeleton: a sidebar, a page header, a strip of figures, a filter card and a table. The coordinator, the main user, had no home and no view of their own coaching. Marketing landed on a page that said “There is no view for your role yet.” And the one thing only this product does, coaching tied to the line it is about, sat three clicks deep, below the call’s metadata, a processing form and a grade sheet.",
      },
      {
        heading: "Principles, Then Words",
        body: "The diagnosis fit in a line: the app was organised around tables in the database, not jobs people do. Before drawing anything I wrote seven principles. Jobs, not tables. The coaching is the hero. One primary thing per screen, and every count must filter something. Work and configuration live apart. Speak the clinic’s language. Systems over one-offs. Right-to-left and every language first-class. Then the words. Lead became Patient. Fetch, transcribe and analyse became one button, Read this call. Oversight became the Access log, and the phone vendor’s jargon became Dialer lines. One rule held the vocabulary together: the label in the navigation, the breadcrumb and the page title are always the same words.",
      },
      {
        heading: "Rebuilding the Map",
        body: "The rail went from up to eight items in no order to at most six, in three groups — Work, Coaching, Clinic — with Settings kept apart from the work. Upload stopped being a place and became a task. Team and analytics had shown the same table, and four lists of people became two. Every renamed route kept a permanent redirect, so no bookmark broke. Breadcrumbs that remember where you came from replaced a Back link that dropped you on the unfiltered register; a command palette reached every page; and every page gained loading, error and not-found states. I wrote the redesign spec on 5 October, the owner settled its open questions the next morning, and all of it was built on 6 October, in about twelve commits.",
      },
      {
        heading: "The Call Page, in Reading Order",
        body: "The call page is where coaching lands, so its order follows the peak-end rule: what matters comes first, and the page ends on what to do next. It used to open on a header of seven facts and end, about 4,850 pixels later, on the draft follow-up email, with the coaching squeezed into columns about 180 pixels wide. Now the header is one line, the audio stays pinned with each coached moment marked on its track, and a Brief gives the summary, one thing to keep and one to change, each a link to its moment. From 1,280 pixels the page has three columns, so the transcript is in the first view. It reads as a message log, the patient on one side and the coordinator on the other, mirrored in Arabic. Each note sits closed under the turn it is about, at the owner’s request, so the conversation reads apart from the commentary; opened, its line to say instead is the largest text in the transcript. A call nobody has read yet shows one button: Read this call, about a minute.",
        plate: {
          src: "/images/case-studies/call-coaching/call-coaching.webp",
          alt: "A call transcript as a message log, with a brass coaching note open under one of the coordinator’s turns: what to watch, and in large type what to say instead",
          caption: "Coaching under the turn it is about",
          w: 2400,
          h: 1500,
        },
      },
      {
        heading: "A Home for Each Job",
        body: "Each role now opens on its own work. The coordinator gets their day: call back, new analyses, gone quiet, a Call button on every row and one thing to try on the next call. A manager gets one work list instead of four boxes, each patient once, with every reason they need attention as a tag. The CEO gets the business, not the queue: the week against the last, what patients ask for, why they hesitate, and a one-line Ask that answers only from the clinic’s own data. Getting there took four layouts of the manager’s home in two months, the assistant and the work trading the wide column, until one rule settled it: the list gets the space. A study of the patient file found it was a census, not a brief: it listed calls and never said what to do about the patient. It now leads with the next step, prints unknown facts as unknown so they read as questions for the next call, and fits on one screen. The same study showed that a coordinator holds a call, not a patient, so reassigning a patient moves calls, and the dialog says how many will move and which will stay.",
      },
      {
        heading: "Who Sees What",
        body: "Access is set per area and per reach. Each of twelve areas, from calls and patients to coaching, insights and the settings, is none, view or edit, and the ones holding patient data add a reach: your own, your team’s, or everyone’s. Nine built-in roles grew out of the first spec’s three. Some lines are drawn on purpose. The CEO’s assistant reads everything and writes nothing. The administrator, who hands out the roles, reads no conversations. Nobody can grant more than they hold. Every call, recording and patient file a person opens goes into the access log.",
      },
      {
        heading: "Colour With One Meaning",
        body: "The look took three tries. In August I gave it a gold identity borrowed from the clinic’s site, with the notes in the margin. A legibility audit of my own tokens measured its structural rules at 1.24:1 and 1.63:1, too faint to see; the fixes shipped that day, and the next day a reset to a stock component library, made because the app had only ever installed six primitives, undid them. A warm gold system followed in September. In November the owner scrapped the visuals, and from three directions side by side chose deep blue and brass, from the navy of the clinic’s logo. The others lost on use: brown chrome is tiring over long evening sessions, and the plainest could belong to any company. Gold had also failed as an action colour, with white on it at 2.46:1 against 13.94:1 on the new blue. The rules are short. Blue is structure and action. Brass has one meaning: this is coaching. Red means act now, and overdue by itself does not earn red. Type is IBM Plex on a scale of 13, 15, 17, 22, 30 and 40; fifteen radius tokens came down to three and thirteen gap values to an eight-step scale; and data is never muted.",
        plate: {
          src: "/images/case-studies/call-coaching/call-ar.webp",
          alt: "The call page in Arabic, mirrored right-to-left, with the summary, the coaching for the call and the next step",
          caption: "The call page in Arabic, mirrored right-to-left",
          w: 2400,
          h: 1262,
        },
      },
      {
        heading: "Reading a Call, Cheaply",
        body: "Calls arrive from the clinic's phone system as HMAC-signed webhooks, checked within a five-minute replay window, and exported WhatsApp conversations come in beside them. Filing a call costs nothing: the webhook stores who called and when and downloads no audio. A clinic's day is mostly voicemails and eight-second callbacks, so by default the recording is fetched and transcribed only when someone asks for it, or automatically for calls inside a length range the clinic sets. A queue and a dedicated worker then run transcription, analysis and translation as separate, retryable stages, through one interface that Deepgram and OpenAI sit behind, so a provider can be swapped without touching the product. Daily and monthly spending limits, checked against the providers' own figures, pause automatic processing once either is reached; a person can still have any call processed.",
      },
      {
        heading: "Checking the Machine",
        body: "Coaching is only useful if it can be trusted. Every claim has to quote a line, and the code checks each quote against the transcript; a quote that is not there earns nothing and is not shown. The score rates how a call was handled, not whether the patient booked: six dimensions, from discovery to commitment, where the model rates the dimensions and never returns the score itself, and a call too slight to grade gets no score rather than a zero. All of it depends on knowing which voice is the clinic’s. The first rule said whoever speaks first is the coordinator. Tested against seven real recordings, it had five of them backwards: on an outbound call the patient answers with a bare hello, and the clinic introduces itself a few turns later. The rule now listens for the line where someone introduces themselves as the clinic, in each language, and all seven came out right. Where two voices are still heard as one, a person can fix who said what.",
      },
      {
        heading: "The Result",
        body: "367 commits from August to November 2026, behind seventeen design specs and 174 test files. There is no second heuristic score to set against the 21; what changed is that each role now opens on its own work, and the coaching is the first thing on the call page instead of the last. It is internal software for a working clinic rather than a public product, which is why it had to be right: the people it evaluates are the people who have to trust it. The screens here are rebuilds with invented patients and staff; the clinic’s real calls stay with the clinic.",
      },
    ],
  },
  "vuedent": {
    number: "II",
    title: "Calm Software for a Dentist With No Time",
    subtitle: "Vuedent",
    category: "Product Design · SaaS",
    year: "2025 – 2026",
    role: "Founder, Product Designer & Developer",
    url: "https://vuedent.com",
    facts: [
      { label: "Product", value: "My own · multi-tenant SaaS" },
      { label: "Users", value: "Solo dentists and small clinics" },
      { label: "Platform", value: "Next.js · PostgreSQL · Drizzle" },
      { label: "Languages", value: "English, Turkish, Arabic, French, Spanish" },
      { label: "Plans", value: "Solo $79 · Team $149 a month" },
      { label: "Scale", value: "310 commits · June 2025 to November 2026" },
    ],
    stats: [
      { value: "310", label: "commits in sixteen months, solo" },
      { value: "7 → 4", label: "sidebar items, plus Recalls" },
      { value: "4 → 3", label: "schedule views, the agenda first" },
      { value: "0 → 12", label: "pixels of corner radius, the biggest soft lever" },
    ],
    diagrams: [
      {
        after: 1,
        caption: "The sidebar, from one item per area to two groups named for who does the work",
      },
    ],
    quote: "A time-poor solo dentist who wants calm, trust, and simplicity.",
    lede: "Vuedent is my own product: practice software for a dentist who is also the receptionist and the bookkeeper. Five years inside a dental clinic showed me what that person’s software gets wrong. Most of the design work was cutting: a sidebar organised by the jobs of a day rather than the tables behind it, one screen where the chart and the X-ray sit together, and a marketing site taken from enterprise-cold to calm.",
    sections: [
      {
        heading: "Who It Is For",
        body: "I designed for one person: a time-poor solo dentist who wants calm, trust and simplicity. They are the dentist, the front desk and the admin at once, juggling disconnected software, manual follow-ups and paperwork. That persona comes from years of working inside a clinic rather than from formal research, so the product stays narrow on purpose: the schedule, the patient, the chart and the bill, in one login. The dashboard opens as a morning huddle: today’s schedule, the active cases and the patients seen most recently.",
      },
      {
        heading: "Organised by Job",
        body: "The first sidebar had seven items, one for each area of the data: Dashboard, Schedule, Patients, Diagnosis, Imaging, Invoicing and Recalls. In August 2026 I cut it to four — Dashboard, Schedule, Patients, Billing — with Recalls below them, and moved diagnosis and imaging into each patient’s case, where that work happens. In October Diagnosis came back as a place of its own, and the sidebar settled into two groups named for who does the work: Care, with Schedule, Patients and Diagnosis, and Front desk, with Recalls and Invoices. Billing split in two, the clinic’s invoices in the app and Vuedent’s own subscription in the user menu, where the old hub had mixed them. A visit has one primary action, Chart this visit. The schedule went from four views to three, with the agenda first. On a phone a bottom bar holds the same places with a + for anything new, the command palette works there too, and a link can open any new-record form directly.",
      },
      {
        heading: "The Diagnosis Workbench",
        body: "Diagnosis is where a dentist spends their attention, so it got one screen: the X-ray viewer and the tooth chart side by side, with a sidebar for the selected tooth. Teeth follow FDI numbering with five surfaces each, and Shift or Ctrl selects several at once. A tooth’s details open in place, where they used to arrive in a drawer that covered the chart, and the image drawer can be pinned open while the chart stays in use. An AI reading of an X-ray is offered as a second opinion; the dentist makes the call.",
      },
      {
        heading: "From Enterprise-Cold to Calm",
        body: "In August 2026 I critiqued the marketing site against that persona. It scored 23 out of 32. It scrolled sideways, measuring 2,968 pixels wide in a 1,440-pixel window; it hijacked three screens of scrolling for one animation; and its product mockups were set in 8 to 10 pixel text. It also looked wrong for the person: slate-900, square corners, loud orange and heavy motion, enterprise-cold. The redesign, Clinical Calm, pulled the single biggest soft lever first, corner radius from 0 to 12 pixels, then calmed the motion, gave clinical cyan and blue the lead, and allowed one peach element per screen. The app took the same language more conservatively, with a sweep of its dark-mode colours.",
        plate: {
          src: "/images/case-studies/vuedent/before.webp",
          alt: "The Vuedent homepage before the redesign: a dark navy hero with the headline in white and orange, an orange button and small activity cards",
          caption: "Before: the dark, orange homepage the critique scored",
          w: 2000,
          h: 900,
        },
      },
      {
        heading: "Trust, Built In",
        body: "Patient data sets the constraints before design does. Each clinic is its own tenant, and every query passes through one scoping helper in the application code. X-rays and clinical images are encrypted with AES-256-GCM under a key for each clinic. Changes to records go into an audit log, and so does every view of an image. Patients get a read-only portal through a signed link that lasts ninety days, opens only with their date of birth, can be revoked, and logs each visit.",
      },
      {
        heading: "Where It Stands",
        body: "Vuedent is live at vuedent.com, with a demo that creates a temporary clinic for four hours so anyone can try it without signing up. It has two plans, Solo at $79 and Team at $149 a month, and runs in five languages. The two migrations the first version was waiting on are done: a lighter data layer, and billing through a new merchant of record. 310 commits from June 2025 to November 2026, every one of them mine.",
      },
    ],
  },
  "jouvence": {
    number: "VI",
    title: "A Luxury Clinic, and the Page Its Ads Land On",
    subtitle: "Jouvence Medical Aesthetic",
    category: "Web Design & Development",
    year: "2025 – 2026",
    role: "Designer & Developer",
    url: "https://www.jouvencetr.com/en",
    facts: [
      { label: "Client", value: "Jouvence Medical Aesthetic, Istanbul" },
      { label: "Engagement", value: "March 2025 to October 2026, in four rounds" },
      { label: "Discipline", value: "Design, build & motion" },
      { label: "Platform", value: "Next.js · GSAP · Lenis" },
      { label: "Languages", value: "French, English, Arabic (RTL)" },
      { label: "Lead capture", value: "WhatsApp, from a two-question form" },
    ],
    stats: [
      { value: "3", label: "languages, French first, Arabic right to left" },
      { value: "2", label: "questions, when the ad already names the treatment" },
      { value: "1", label: "call to action in the hero" },
      { value: "4", label: "rounds: the build, a redesign, motion, the ad page" },
    ],
    diagrams: [
      {
        after: 2,
        caption: "The ad link carries the treatment, so the form asks only for a name and a number",
      },
    ],
    quote: "The design conveys exclusivity through restraint, not ornamentation.",
    lede: "Jouvence is a medical aesthetics clinic in Istanbul offering dental work, hair restoration and a VIP concierge to patients who fly in for treatment. I designed and built its site in French, English and Arabic, came back a year later to rebuild it for a premium look and calmer motion, then designed the page its ads land on: a consultation form that hands every enquiry to WhatsApp.",
    sections: [
      {
        heading: "The Brief",
        body: "The clinic sells on care that feels personal: German, American and Swiss dental materials, sapphire FUE and DHI hair transplants, and a VIP tier with private transport and accommodation. Its patients board a plane for treatment, so the site had to earn trust from a distance, in French, English and Arabic, and still make the next step obvious.",
        plate: {
          src: "/work/site-jouvence-vip.webp",
          alt: "The VIP Treatment section on jouvencetr.com: a gold serif heading over a black page, the inside of a private van and two views of it outside",
          caption: "The VIP tier, set in black and gold",
          w: 2000,
          h: 1333,
        },
      },
      {
        heading: "Restraint, Then Motion",
        body: "The direction is luxury minimalism: black and white with gold, light weights, a serif italic for one word in each heading, and a lot of space. The first version was built in spring 2025. In April 2026 I rebuilt it for a more premium look, better accessibility, a gallery that works from the keyboard and cleaner search markup. In May motion became part of the design: GSAP and Lenis for scroll that feels handled, a short preloader, a hero with a single call to action, and dark mode that follows the visitor’s system.",
      },
      {
        heading: "The Page the Ads Land On",
        body: "In October 2026 the clinic’s Meta ads needed somewhere to land. Each ad set links with the treatment it advertises, so the page opens with that treatment’s headline, offer and gallery, and the form asks two quick questions: a name and a WhatsApp number. Without a treatment in the link it asks three, with a picker first. The country code is guessed from where the visitor is, then from their browser’s language. A wrong field takes the focus, so the visitor lands on what to fix. Once sent, the lead is emailed to the clinic after the reply has gone back, a thank-you shows for 900 milliseconds, and WhatsApp opens with the message already written. If the send fails, WhatsApp opens anyway: the patient can still reach the clinic there. The page is for ads only and kept out of search.",
        plate: {
          src: "/work/site-jouvence-lp.webp",
          alt: "The consultation page for implants: “A full, natural smile in just 2 trips” on black, beside a white form with dental implants already selected, a name field and a WhatsApp number with a country code",
          caption: "The implants ad lands here, its treatment already chosen",
          w: 2000,
          h: 1215,
        },
      },
      {
        heading: "Three Languages, One Layout",
        body: "French is the default, with English and Arabic beside it. Arabic mirrors the whole layout right to left, but a phone number stays left to right inside it, because that is how it is read and typed. The same form, the same offer and the same hand-off to WhatsApp work in all three.",
        plate: {
          src: "/work/site-jouvence-lp-ar.webp",
          alt: "The Arabic consultation page, mirrored: the headline on the right, the form on the left with the phone field still written left to right",
          caption: "Mirrored in Arabic, the phone number still left to right",
          w: 2000,
          h: 1194,
        },
      },
      {
        heading: "Where It Stands",
        body: "The site and the ad page are live at jouvencetr.com. The work ran from March 2025 to October 2026 in four rounds, 37 commits, design through deployment. I have no figures from the clinic on what the page brings in, so this study claims none.",
      },
    ],
  },
  "omar-marketing": {
    number: "VIII",
    title: "A Media Buyer Makes His Own Case",
    subtitle: "Omar Marketing",
    category: "Web & Motion",
    year: "2026",
    role: "Designer & Developer",
    url: "https://omar.marketing",
    facts: [
      { label: "Client", value: "Omar Karaa, performance marketer" },
      { label: "Discipline", value: "Design, motion & front-end" },
      { label: "Platform", value: "Next.js · Three.js" },
      { label: "Languages", value: "English · Arabic (RTL)" },
      { label: "Measurement", value: "Tag Manager · GA4" },
      { label: "Performance", value: "95+ Lighthouse" },
    ],
    stats: [
      { value: "95+", label: "Lighthouse performance score" },
      { value: "2", label: "languages — English & RTL Arabic" },
      { value: "$2M+", label: "ad spend managed by the client" },
    ],
    quote: "Nothing decorative survives if it costs a tenth of a second.",
    lede: "A performance marketer managing millions in annual ad spend has a specific problem: his own site has to outperform the landing pages he critiques for a living. Nothing decorative survives if it costs a tenth of a second.",
    sections: [
      {
        heading: "The Brief",
        body: "Omar sells measurable outcomes — cost per lead, return on ad spend, conversion rates. The site needed to prove competence in the first three seconds, present real campaign case studies including clinics I had also worked with, and convert in English and Arabic for clients across Turkey and the Gulf.",
      },
      {
        heading: "Design Direction",
        body: "Dark, high-contrast, and quiet where the work should speak — with Three.js visuals carrying the atmosphere instead of stock photography. The motion is there to signal technical credibility on a site selling technical credibility, which meant it had to be cheap to render: GPU-composited, paused when off-screen, and reduced for users who ask for less motion.",
      },
      {
        heading: "Built to Be Measured",
        body: "Bilingual EN/AR with RTL, 95+ Lighthouse performance, and conversion tracking wired through Tag Manager and GA4 from day one — because the first thing a media buyer does with a new site is check whether its own events fire correctly.",
        plate: {
          src: "/images/case-studies/omar-numbers.jpg",
          alt: "The omar.marketing track-record section — 300%+ ROAS, $2M+ ad spend, ~50% qualified-lead rate",
          caption: "The client's own numbers at display size — the section the site exists to support",
          w: 2880,
          h: 1520,
        },
      },
      {
        heading: "The Result",
        body: "An agency site that passes the audit its owner would run on anyone else's, live at omar.marketing and doubling as a demonstration that performance and visual ambition are not opposed.",
      },
    ],
  },
  "esteexpert": {
    number: "VII",
    title: "Thirty Treatments, Six Ways In",
    subtitle: "EsteExpert Clinic",
    category: "Web Design & Development",
    year: "2026",
    role: "Designer & Developer",
    url: "https://esteexpert.clinic",
    facts: [
      { label: "Client", value: "EsteExpert, Istanbul" },
      { label: "Engagement", value: "January to March 2026" },
      { label: "Discipline", value: "UX, design & build" },
      { label: "Languages", value: "English, Arabic, Turkish, French" },
      { label: "Built", value: "Category navigation · inquiry form · graft calculator" },
      { label: "Scale", value: "31 commits · 30 services, 2 check-ups" },
    ],
    stats: [
      { value: "30", label: "services and two check-ups, behind six cards" },
      { value: "4", label: "languages, Arabic right to left" },
      { value: "8", label: "hair-loss patterns in the graft calculator" },
      { value: "4", label: "hair types, each moving the estimate" },
    ],
    quote: "A patient should find their treatment before they have to ask for it.",
    lede: "EsteExpert is a clinic in Istanbul offering medical treatments, cosmetic procedures and health check-ups to patients from abroad: thirty services and two check-up packages. I designed and built its site in four languages around one problem, helping a patient find their treatment and ask about it, and then a hair-graft calculator that turns the most anxious question in hair restoration into a range they can see.",
    sections: [
      {
        heading: "Too Many Doors",
        body: "Thirty services is too many to list, and a patient arriving from an ad or a search knows the problem, not the name of the procedure. So the treatments sit behind six cards, medical treatments, check-ups, plastic and reconstructive surgery, dental aesthetics, weight loss and hair restoration, each with a photograph and one line, opening onto its services. Where several pages had described versions of the same service, such as three techniques of hair transplant, they became one, and each old address redirects to it permanently, so no link from an ad or a search result breaks.",
        plate: {
          src: "/work/site-esteexpert-treat.webp",
          alt: "Our Treatments on esteexpert.clinic: six photographic cards, Medical Treatments, Check-ups, Plastic & Reconstructive Surgery, Dental Aesthetics, Weight Loss and Hair Restoration",
          caption: "Six cards, each opening onto its services",
          w: 2000,
          h: 1333,
        },
      },
      {
        heading: "One Form, in Order",
        body: "Every enquiry goes through one form. The patient picks a category, and the list of services narrows to that category, so what reaches the clinic’s coordinators names a treatment rather than “I have a question”. Country of residence and a free note follow; the reply time is stated under the button. The quick WhatsApp route asks for the phone number first, the one thing a coordinator needs to call back.",
        plate: {
          src: "/work/site-esteexpert-inquiry.webp",
          alt: "The inquiry page: “Start Your Health Journey” beside a form with name, email, phone, country, then a category and a service drop-down, and a teal Submit Inquiry button",
          caption: "Pick a category and the service list follows; a partner hospital’s photo is left out of this capture",
          w: 2000,
          h: 1389,
        },
      },
      {
        heading: "The Graft Calculator",
        body: "Someone considering a hair transplant wants to know how many grafts, and whether it can be done in one visit, before they will talk to anyone. The calculator asks two things: their pattern of hair loss, as eight illustrated stages of the Norwood scale including a vertex variant, and their hair type, straight, wavy, curly or afro, which moves the estimate. It answers with a range of grafts, and above 4,500 it says plainly that two sessions are likely. A short form follows the answer. It is built in all four languages but not yet linked from the site, and its cost comparison runs on indicative rates rather than the clinic’s prices.",
        plate: {
          src: "/work/site-esteexpert-calc.webp",
          alt: "The Hair Graft Calculator: eight illustrated heads for the stages of hair loss with Stage 5 selected, four hair types with Straight selected, and an estimate of 3,000 to 4,500 grafts",
          caption: "Pattern and hair type in, a range of grafts out",
          w: 1600,
          h: 1433,
        },
      },
      {
        heading: "Four Languages, Fast",
        body: "The site runs in English, Arabic, Turkish and French, with Arabic set in Tajawal and mirrored right to left. Fraunces carries the headings and Geist the text. A clinic that lives on search has to be quick on a phone, so the critical CSS is inlined, the tag manager waits until the page has loaded, and the hero image is fetched first.",
      },
      {
        heading: "Where It Stands",
        body: "The site is live at esteexpert.clinic, built from January to March 2026 in 31 commits. The calculator is ready for the day the clinic links it. I have no figures on enquiries to report, so this study claims none.",
      },
    ],
  },
  "awab-design": {
    number: "V",
    title: "A Studio Site That Sells One Thing",
    subtitle: "awab.design",
    category: "Web Product Design",
    year: "2024 – Present",
    role: "Founder, Designer & Developer",
    url: "https://www.awab.design",
    facts: [
      { label: "Product", value: "My own studio · websites for clinics" },
      { label: "Users", value: "Clinic owners, marketers and coordinators" },
      { label: "Platform", value: "Next.js · Drizzle · Neon · Better Auth" },
      { label: "Languages", value: "English, Arabic, Turkish, French" },
      { label: "Built", value: "Website check · playbook · pricing · chat assistant" },
      { label: "Scale", value: "236 commits · July 2024 to November 2026" },
    ],
    stats: [
      { value: "236", label: "commits since July 2024" },
      { value: "7 of 10", label: "answers suggested by a scan of the clinic’s site" },
      { value: "3", label: "fixes, in order, from the lowest answers" },
      { value: "883 KB", label: "of JavaScript gone with the 3D hero" },
    ],
    diagrams: [
      {
        after: 1,
        caption: "The website check: the scan suggests, the visitor decides, and the score comes with three fixes in order",
      },
    ],
    quote: "Your ads bring visitors. Your website decides if they book.",
    lede: "awab.design is my own studio’s site, and the one product where I am the client, the designer and the support desk. Over two years it narrowed from a portfolio for any small business to one offer, websites for clinics that treat patients from abroad, and it gained a product of its own: a website check that scores a clinic’s site and tells the owner the three things to fix first.",
    sections: [
      {
        heading: "Who It Is For",
        body: "The people the site is for run, market or answer the phones at dental, hair and aesthetic clinics in Istanbul whose patients fly in from the Gulf, Europe, the UK and Russia. Its headline promise is theirs: “Your ads bring visitors. Your website decides if they book.” It did not start there. In spring 2026 it spoke to small businesses in general; clinics came next; by October there was one offer. Visitors who are not clinics still get a shorter set of questions rather than a dead end.",
      },
      {
        heading: "The Website Check",
        body: "The way in is a free check that scores how ready a clinic’s site is for patients from abroad. It asks for an email first and saves a partial lead, so I can see how far people get even when they never reach the end; in October I tried asking for it after the results, then made it the first step. A scan of the home page and its speed on a phone then suggests seven of the ten answers, and the progress bar counts them as done. The scan is evidence, not a verdict: any answer can be changed, and three, about the patient’s journey, tracking and feedback, are never guessed, because a home page cannot answer them honestly. Each answer is yes, partly or no, the total is a score out of 100 in four bands, and the three lowest answers become the three fixes, in order. The server works the score out again rather than trusting the page, and grades the lead hot, warm or cold where the visitor never sees it.",
        plate: {
          src: "/work/site-awab-check.webp",
          alt: "A sample report from the website check: a score of 50 out of 100, the biggest gap named, and three fixes in order, each with the visitor’s answer",
          caption: "A sample report, filled with demo answers",
          w: 2000,
          h: 1316,
        },
      },
      {
        heading: "The Playbook",
        body: "The check leads to a playbook, How to Prepare Your Website for International Patients in 30 Days: ten chapters, seventeen templates to copy and ten quick wins, in all four languages on the web and as an English PDF. It marks the reader’s own gaps from their check, so it reads as their plan rather than a brochure, and a pack of templates follows by email two days later. Each copy opens with a key tied to the reader, and the pages stay out of search.",
        plate: {
          src: "/work/site-awab-playbook.webp",
          alt: "The playbook page: “More international patients. Same ad budget.” beside the cover, ten chapters, seventeen templates and what the reader gets",
          caption: "The playbook the check leads to",
          w: 2000,
          h: 958,
        },
      },
      {
        heading: "Pricing in the Open",
        body: "Prices are published in one list in US dollars, the same in every language, where there had been regional prices and Turkish lira: a Clinic Website from $1,200, a Clinic Growth System from $2,500, a Brand Kit at $600, and care from $79 a month. Above the packages one question, “Do you run ads in other countries?”, highlights the one that fits, and beside it sits what one patient from abroad typically spends, so the price is read against it. The Brand Kit stays out of the website packages on purpose: the check, the two-column grid and the fit question all assume exactly two.",
        plate: {
          src: "/work/site-awab-pricing.webp",
          alt: "The pricing page: what a patient from abroad typically spends, the question “Do you run ads in other countries?”, and two packages side by side, Clinic Website from $1,200 and Clinic Growth System from $2,500",
          caption: "One question picks the package; the patient’s value comes first",
          w: 2000,
          h: 1389,
        },
      },
      {
        heading: "An Assistant With Manners",
        body: "A chat assistant answers visitors’ questions. It asks one qualifying question at a time, asks for contact details at most twice and never after a no, and says it is an AI. When someone does leave their details, they become a graded lead and I get an email. It closes on Escape, respects reduced motion, mirrors its place in Arabic, stays above the keyboard on a phone, and keeps out of the way while a check is running.",
      },
      {
        heading: "What I Took Out",
        body: "Most of the design work was removal. The 3D hero went, and 883 KB of JavaScript with it; the work itself leads now, in photographed mockups. The quote calculator went. A sticky call to action on phones and a pulsing chat button were tried and dropped. The language used to be picked from the visitor’s location and now follows their browser. Scheduled AI blog drafts were switched off, because generic posts dilute the clinic positioning. In November one typeface, Thmanyah, took over both Latin and Arabic, and the Arabic was rewritten in a light Sudanese voice.",
      },
      {
        heading: "Where It Stands",
        body: "The site is live at awab.design in four languages, with light and dark themes, on Next.js with Drizzle and Neon Postgres, Better Auth and Resend. A demo clinic site shows what the packages produce. 236 commits since July 2024, all designed, built and run by me. This study leaves out its traffic and enquiry numbers.",
      },
    ],
  },
};
