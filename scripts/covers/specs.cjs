// What each system cover says, in the words of the verified site copy and case studies.
// W and C are the folders of the work images and the case-study images. Per cover: bg, ink, soft (the kicker),
// accent (numbers, curves, list dots), wash and chip (list cards); size overrides the layout of a cut (system.cjs).
// Per step: kind (screen, phone or list), img, crop: [x, y, w] as fractions of the image, ar (the frame's ratio),
// dy (0 high, 1 low, in place of the alternating stagger), thumb: false to keep the step off the 4:3 card cover.
// card: the plainer index-card cover of a product or site (card.cjs), its pieces laid out by hand.
module.exports = ({ W, C }) => ({
  vuedent: {
    bg: "#155e75", ink: "#f4fbfd", soft: "rgba(244,251,253,.66)", accent: "#8fdcea", wash: "rgba(143,220,234,.10)", shadow: 0.5, glow: 0.14,
    card: {
      pieces: [
        { img: C + "vuedent/dash.webp", crop: [0.03, 0.22, 0.62], x: 230, y: 190, w: 780, rot: -7 },
        { img: C + "vuedent/pricing.webp", x: 1400, y: 1030, w: 780, rot: -7 },
        { img: C + "vuedent/hero.webp", x: 808, y: 606, w: 1080 },
      ],
    },
    kicker: "Practice software · SaaS",
    head: ["Five apps,", "one login"],
    nodes: [
      { kind: "list", ar: 1.2, items: ["Scheduling", "Patient records", "X-ray analysis", "Invoicing"], label: "What a solo dentist juggles" },
      { img: C + "vuedent/juggle.webp", crop: [0.5, 0.27, 0.41], ar: 1.35, label: "One login, one bill, one place" },
      { img: C + "vuedent/dash.webp", crop: [0.04, 0.27, 0.42], label: "The day’s schedule at a glance" },
      { img: C + "vuedent/pricing.webp", crop: [0.1, 0.06, 0.85], label: "Priced in the open", thumb: false },
    ],
  },
  "saphire-app": {
    bg: "#9c8b60", ink: "#fffaf0", soft: "rgba(255,250,240,.72)", accent: "#fff1cc", wash: "rgba(255,241,204,.12)", shadow: 0.45, glow: 0.18,
    card: {
      pieces: [
        { phone: true, img: C + "saphire-app/home.webp", x: 440, y: 680, w: 340, rot: -9 },
        { phone: true, img: C + "saphire-app/estimate.webp", x: 1176, y: 560, w: 340, rot: 9 },
        { phone: true, img: C + "saphire-app/welcome.webp", x: 808, y: 606, w: 390 },
      ],
    },
    kicker: "Patient app · Mobile product design",
    /* On the wide cut the phones drop first and last, so the one long label sits high, and the labels take
       one line each, which leaves the phones more height. */
    size: { thumb: { top: 440, bottom: 1160 }, wide: { top: 366, bottom: 905, stagger: 40, gap: 140, lines: 1, spill: 1, lowFirst: true } },
    head: ["From first concern", "to a planned trip"],
    nodes: [
      { kind: "phone", img: C + "saphire-app/home.webp", label: "Concerns and photos" },
      { kind: "phone", img: C + "saphire-app/estimate.webp", label: "A free estimate" },
      { kind: "phone", img: C + "saphire-app/trip.webp", label: "A planned trip" },
      { kind: "phone", img: C + "saphire-app/chat.webp", label: "The clinic, a tap away", thumb: false },
    ],
  },
  "saphire-dent": {
    bg: "#e7e1d6", ink: "#1c1914", soft: "rgba(28,25,20,.58)", accent: "#9a7a3a", wash: "rgba(154,122,58,.07)", chip: "rgba(255,255,255,.75)", shadow: 0.28, glow: 0.45,
    card: {
      /* the site's own navy, which its dark opening screen sits in */
      bg: "#0b2a44", light: "120,170,210", glow: 0.16, shadow: 0.7, ring: "rgba(255,255,255,.12)",
      pieces: [
        { img: W + "site-saphiredent-lp-steps.webp", crop: [0.065, 0, 0.87], x: 230, y: 190, w: 780, rot: -7 },
        { phone: true, img: W + "site-saphiredent-lp-mob.webp", x: 1380, y: 1000, w: 330, rot: -7 },
        { img: W + "site-saphiredent.webp", x: 808, y: 606, w: 1080 },
      ],
    },
    kicker: "Clinic site & landing pages · 10 languages",
    head: ["Ten languages,", "one lead pipeline"],
    nodes: [
      { img: W + "site-saphiredent.webp", crop: [0, 0, 1], ar: 1.6, label: "The site, in ten languages", thumb: false },
      { kind: "phone", img: W + "site-saphiredent-lp-mob.webp", label: "The first field on the first screen" },
      { img: W + "site-saphiredent-lp-steps.webp", crop: [0.065, 0, 0.87], ar: 1.57, label: "Eight sections, agreed with the owner" },
      { kind: "list", ar: 1.05, items: ["Lead pipeline", "Clinic CRM"], label: "Into the clinic’s CRM" },
    ],
  },
  "awab-design": {
    bg: "#16171a", ink: "#f2f2f3", soft: "rgba(242,242,243,.6)", accent: "#e6e6e8", wash: "rgba(255,255,255,.06)", shadow: 0.7, glow: 0.08,
    card: {
      light: "255,255,255", glow: 0.07, shadow: 0.8, ring: "rgba(255,255,255,.1)",
      pieces: [
        { img: W + "site-awab-check.webp", x: 230, y: 190, w: 780, rot: -7 },
        { img: W + "site-awab-playbook.webp", x: 1400, y: 1030, w: 780, rot: -7 },
        { img: W + "site-awab-home.webp", x: 808, y: 606, w: 1060 },
      ],
    },
    kicker: "Studio site · Web product",
    head: ["A website check", "that names three fixes"],
    nodes: [
      { kind: "list", ar: 1.2, items: ["Scan suggests", "Visitor confirms"], label: "A scan suggests seven of ten answers" },
      { img: W + "site-awab-check.webp", crop: [0.02, 0, 0.95], label: "A score and three fixes, in order" },
      { img: W + "site-awab-playbook.webp", crop: [0.04, 0, 0.69], label: "Then a 30-day playbook" },
    ],
  },
  dentbazaar: {
    bg: "#dcefe9", ink: "#0e2a28", soft: "rgba(14,42,40,.6)", accent: "#13917f", wash: "rgba(19,145,127,.07)", chip: "rgba(255,255,255,.8)", shadow: 0.25, glow: 0.5,
    card: {
      pieces: [
        { img: W + "site-bazaar-product.webp", crop: [0, 0.06, 0.8], x: 200, y: 170, w: 760, rot: -7 },
        { img: W + "site-bazaar-catalog.webp", x: 1400, y: 1010, w: 640, rot: -7 },
        { img: W + "site-bazaar.webp", x: 808, y: 606, w: 1000 },
      ],
    },
    kicker: "B2B marketplace · Web & mobile",
    head: ["Dental supplies,", "bought by specification"],
    nodes: [
      { img: W + "site-bazaar-catalog.webp", crop: [0, 0, 1], label: "A catalogue by brand, price, stock" },
      { img: W + "site-bazaar-product.webp", crop: [0, 0, 1], label: "Trade pricing behind sign-in" },
      { kind: "list", ar: 1.2, items: ["Bulk discounts", "Seller panels", "Cart"], label: "Bought in bulk" },
      { img: W + "site-bazaar-ar.webp", crop: [0.07, 0, 0.83], label: "Arabic, right to left", thumb: false },
    ],
  },
  jouvence: {
    bg: "#14110c", ink: "#f3ead8", soft: "rgba(243,234,216,.6)", accent: "#d4a64a", wash: "rgba(212,166,74,.08)", shadow: 0.8, glow: 0.08,
    card: {
      light: "212,166,74", glow: 0.16, shadow: 0.85, ring: "rgba(243,234,216,.12)",
      pieces: [
        { img: W + "site-jouvence-services.webp", x: 230, y: 190, w: 780, rot: -7 },
        { img: W + "site-jouvence-lp-fr.webp", x: 1400, y: 1030, w: 780, rot: -7 },
        { img: W + "site-jouvence.webp", x: 808, y: 606, w: 1060 },
      ],
    },
    kicker: "Clinic site & ad landing page",
    size: { thumb: { top: 460, bottom: 1150 }, wide: { top: 380, bottom: 890 } },
    head: ["An ad, two questions,", "then WhatsApp"],
    nodes: [
      { img: W + "site-jouvence.webp", crop: [0.05, 0, 0.9], label: "The site, in French, English, Arabic", thumb: false },
      { kind: "list", ar: 0.95, items: ["Ad", "Treatment named"], label: "The link names the treatment" },
      { kind: "phone", img: W + "site-jouvence-lp-mob.webp", label: "A name and a number" },
      { kind: "list", ar: 0.95, items: ["WhatsApp"], label: "The team replies on WhatsApp" },
    ],
  },
  esteexpert: {
    bg: "#0e7c7b", ink: "#f2fbfa", soft: "rgba(242,251,250,.68)", accent: "#ffc163", wash: "rgba(255,193,99,.10)", shadow: 0.45, glow: 0.14,
    card: {
      glow: 0.16, shadow: 0.55,
      pieces: [
        { img: W + "site-esteexpert-calc.webp", x: 250, y: 190, w: 700, rot: -7 },
        { phone: true, img: W + "site-esteexpert-mob-hero.webp", x: 1380, y: 1000, w: 330, rot: -7 },
        { img: W + "site-esteexpert.webp", ar: 1.72, x: 808, y: 606, w: 1080 },
      ],
    },
    kicker: "Clinic site · 4 languages",
    head: ["Thirty treatments,", "six ways in"],
    nodes: [
      { img: W + "site-esteexpert-treat.webp", crop: [0.02, 0, 0.95], label: "Six cards for thirty services" },
      { img: W + "site-esteexpert-calc.webp", crop: [0, 0, 1], label: "A graft range you can see" },
      { img: W + "site-esteexpert-inquiry.webp", crop: [0, 0, 1], label: "One form that names the treatment" },
    ],
  },
});
