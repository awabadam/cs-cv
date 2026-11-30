// node scripts/covers/hero.cjs [dark|gold] [--dry]
// The patient-app tile of the home hero (src/assets/work/hero-saphire-app.webp, 1260×2240): the welcome and
// estimate screens in phones, laid out at 630×1120 and shot at 2×. "dark", on the site: dark brown, a gold sun
// with fine rings behind the pair, and the journey card lifted off the home screen. "gold": the pair alone on the
// brand's gold, the alternative kept for a switch. Renders with headless Firefox into out/; --dry stops there.
const path = require("path");
const sharp = require("sharp");
const { OUT, STUDIES, WORK, url, shoot } = require("./lib.cjs");

const A = path.join(STUDIES, "saphire-app");

const css = `
html{zoom:2}
body{margin:0;width:630px;height:1120px;overflow:hidden;position:relative;background:var(--bg)}
.glow{position:absolute;inset:0;background:var(--glow)}
.grain{position:absolute;inset:0;opacity:.05;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>")}
.ph{position:absolute;width:var(--w);aspect-ratio:816/1770;padding:calc(var(--w)*.03);box-sizing:content-box;border-radius:calc(var(--w)*.16);
 background:linear-gradient(145deg,#3a3734,#121110 40%,#0b0a09);
 box-shadow:0 0 0 1.2px rgba(255,240,215,var(--edge,.16)) inset,0 calc(var(--w)*.2) calc(var(--w)*.28) calc(var(--w)*-.06) rgba(20,12,4,var(--sh,.55)),0 calc(var(--w)*.04) calc(var(--w)*.08) rgba(20,12,4,.25)}
.ph .g{width:100%;height:100%;border-radius:calc(var(--w)*.13);overflow:hidden;position:relative;background:#fff}
.ph img{display:block;width:100%;height:100%}
.ph .g::after{content:"";position:absolute;top:calc(var(--w)*.026);left:50%;width:30%;height:calc(var(--w)*.085);transform:translateX(-50%);border-radius:99px;background:#0b0a09}
.card{position:absolute;border-radius:var(--r,18px);overflow:hidden;background:#fafafa;
 box-shadow:0 30px 50px -18px rgba(20,12,4,var(--csh,.45)),0 8px 18px -6px rgba(20,12,4,.22),0 0 0 1px rgba(0,0,0,.04)}
.card img{display:block;width:100%}
`;

/* Parts of a screen lifted out as cards of their own: [screen, left, top, width, height] in its pixels. */
const CROPS = { journey: ["home", 52, 144, 711, 438] };

const phone = (img, x, y, w, rot = 0, extra = "") =>
  `<div class="ph" style="--w:${w}px;left:${x}px;top:${y}px;transform:rotate(${rot}deg);${extra}"><div class="g"><img src="${url(path.join(A, img + ".webp"))}"></div></div>`;
const card = (img, x, y, w, rot = 0, r = 18) =>
  `<div class="card" style="left:${x}px;top:${y}px;width:${w}px;--r:${r}px;transform:rotate(${rot}deg)"><img src="${url(path.join(OUT, `crop-${img}.png`))}"></div>`;
/* A sun of diameter d centred at (x, y), with fine rings around it. */
const disc = (x, y, d, rings) =>
  `<div style="position:absolute;left:${x}px;top:${y}px;width:0;height:0">${rings
    .map((r, i) => `<div style="position:absolute;left:${-r / 2}px;top:${-r / 2}px;width:${r}px;height:${r}px;border-radius:50%;border:1px solid rgba(226,186,110,${0.34 - i * 0.07})"></div>`)
    .join("")}<div style="position:absolute;left:${-d / 2}px;top:${-d / 2}px;width:${d}px;height:${d}px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#f3d9a0,#cfa056 50%,#94692e);box-shadow:0 0 140px 30px rgba(214,165,80,.28)"></div></div>`;

const VARIANTS = {
  dark: {
    bg: "linear-gradient(170deg,#2a2017 0%,#18120d 55%,#0f0c09 100%)",
    glow: "radial-gradient(50% 30% at 35% 28%,rgba(226,182,100,.22),transparent 75%)",
    body:
      disc(232, 358, 380, [540, 700, 860, 1020]) +
      phone("estimate", 290, 180, 262, 7, "--sh:.6;--edge:.3") +
      phone("welcome", 112, 340, 290, -4, "--sh:.7;--edge:.3") +
      card("journey", 232, 866, 278, -4, 20),
  },
  gold: {
    bg: "linear-gradient(165deg,#dcc28a 0%,#c39d58 50%,#9b7438 100%)",
    glow: "radial-gradient(70% 45% at 25% 10%,rgba(255,248,228,.55),transparent 70%)",
    body: phone("estimate", 290, 140, 262, 7, "--sh:.45") + phone("welcome", 112, 300, 290, -4, "--sh:.5"),
  },
};

(async () => {
  const args = process.argv.slice(2);
  const name = args.find((a) => !a.startsWith("--")) ?? "dark";
  const v = VARIANTS[name];
  if (!v) throw new Error(`no variant ${name}; try ${Object.keys(VARIANTS).join(" or ")}`);
  for (const [k, [img, left, top, width, height]] of Object.entries(CROPS))
    await sharp(path.join(A, img + ".webp")).extract({ left, top, width, height }).png().toFile(path.join(OUT, `crop-${k}.png`));
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="--bg:${v.bg};--glow:${v.glow}"><div class="glow"></div><div class="grain"></div>${v.body}</body></html>`;
  const png = shoot(`hero-${name}`, html, 1260, 2240);
  const file = path.join(WORK, "hero-saphire-app.webp");
  if (!args.includes("--dry")) await sharp(png).webp({ quality: 86 }).toFile(file);
  console.log(args.includes("--dry") ? png : file);
})();
