// node scripts/covers/archive.cjs [ids...]
// The covers of the archive cards, set out like the Behance covers of the main projects: a project's own
// pieces on a ground of its colour, the key piece in the middle and the rest at the edges, running off them.
// Each archive id in archive-specs.cjs (as in src/data/archive.json) is rendered with headless Firefox to
// out/ar-<id>-0.png (M-07 → ar-m07-0), 1616×1212; the archive build turns it into the card's picture.
const path = require("path");
const sharp = require("sharp");
const { WORK, OUT, url, shoot } = require("./lib.cjs");
const specs = require("./archive-specs.cjs");

const W = 1616, H = 1212;
const source = (key) => path.join(WORK, `ar-${key}.webp`);

/* Where the pieces go: a centre and a box, as fractions of the cover, that the piece is fitted into, then turned
   by rot degrees. The first piece is the key one. */
const LAYOUTS = {
  /* the key piece in the middle, up to four more at the corners, under it */
  behance: () => [
    { x: 0.5, y: 0.5, w: 0.54, h: 0.6, rot: 0, z: 9 },
    { x: 0.12, y: 0.15, w: 0.36, h: 0.44, rot: -9 },
    { x: 0.88, y: 0.85, w: 0.36, h: 0.44, rot: 8 },
    { x: 0.89, y: 0.14, w: 0.34, h: 0.4, rot: 10 },
    { x: 0.11, y: 0.86, w: 0.34, h: 0.4, rot: -7 },
  ],
  /* photographs and renders: the key one larger, the rest level behind it */
  still: () => [
    { x: 0.5, y: 0.5, w: 0.64, h: 0.68, rot: 0, z: 9 },
    { x: 0.12, y: 0.15, w: 0.36, h: 0.44, rot: -2 },
    { x: 0.88, y: 0.85, w: 0.36, h: 0.44, rot: 1.5 },
    { x: 0.89, y: 0.14, w: 0.34, h: 0.4, rot: 2 },
    { x: 0.11, y: 0.86, w: 0.34, h: 0.4, rot: -1.5 },
  ],
  /* two pieces, one over the other on a diagonal */
  pair: () => [
    { x: 0.37, y: 0.44, w: 0.54, h: 0.66, rot: -5 },
    { x: 0.65, y: 0.58, w: 0.54, h: 0.66, rot: 5, z: 2 },
  ],
  /* upright pieces side by side, fanned, the middle ones on top */
  fan: (n) =>
    Array.from({ length: n }, (_, i) => {
      const t = n === 1 ? 0 : i / (n - 1) - 0.5;
      return { x: 0.5 + t * (n > 3 ? 0.62 : 0.48), y: 0.52 + Math.abs(t) * 0.06, w: 0.4, h: 0.72, rot: t * 16, z: 9 - Math.round(Math.abs(t) * 8) };
    }),
  /* three cards down a diagonal, the middle one on top, as on the Bespoke and Nenzo covers */
  stack: () => [
    { x: 0.3, y: 0.27, w: 0.46, h: 0.46, rot: -11 },
    { x: 0.7, y: 0.74, w: 0.46, h: 0.46, rot: -11 },
    { x: 0.5, y: 0.5, w: 0.5, h: 0.5, rot: -5, z: 9 },
  ],
};

/* A logo sheet: equal tiles in a grid, square to the cover. */
function sheet(n, spec) {
  const cols = spec.cols ?? 3, rows = Math.ceil(n / cols), ar = spec.tile ?? 4 / 3, gap = 0.03 * W;
  const tw = Math.min((0.86 * W - (cols - 1) * gap) / cols, ((0.84 * H - (rows - 1) * gap) / rows) * ar), th = tw / ar;
  const x0 = (W - (cols * tw + (cols - 1) * gap)) / 2, y0 = (H - (rows * th + (rows - 1) * gap)) / 2;
  return Array.from({ length: n }, (_, i) => ({
    x: (x0 + (i % cols) * (tw + gap) + tw / 2) / W, y: (y0 + Math.floor(i / cols) * (th + gap) + th / 2) / H,
    w: tw / W, h: th / H, rot: 0, fill: true,
  }));
}

/* A logo is trimmed of its margin and set on a plate of its own background colour, with room around it. */
async function logo(key) {
  const file = path.join(OUT, `trim-${key}.png`);
  await sharp(source(key)).trim({ threshold: 18 }).png().toFile(file);
  const [r, g, b] = await sharp(source(key)).extract({ left: 2, top: 2, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
  return { file, plate: `rgb(${r},${g},${b})` };
}

async function build(spec) {
  const layout = spec.layout ?? (spec.still ? "still" : "behance");
  const slots = layout === "sheet" ? sheet(spec.pieces.length, spec) : LAYOUTS[layout](spec.pieces.length);
  const shadow = spec.shadow ?? 0.42;
  const cards = [];
  for (const [i, pc] of spec.pieces.entries()) {
    const s = { ...slots[i], ...pc.at };
    const m = await sharp(source(pc.key)).metadata();
    const lg = pc.logo ? await logo(pc.key) : null;
    /* the frame: the picture's own shape, a plate's set shape, or the tile's */
    const r = s.fill ? s.w * W / (s.h * H) : pc.ar ?? (lg ? 4 / 3 : m.width / m.height);
    const w = Math.min(s.w * W, s.h * H * r), h = w / r;
    const inner = lg
      ? `<img src="${url(lg.file)}" style="object-fit:contain;padding:${(pc.pad ?? 0.17) * Math.min(w, h)}px">`
      : `<img src="${url(source(pc.key))}" style="object-fit:cover;object-position:${pc.pos ?? "50% 50%"}">`;
    cards.push(
      `<div class="c" style="left:${s.x * W - w / 2}px;top:${s.y * H - h / 2}px;width:${w}px;height:${h}px;` +
        `transform:rotate(${s.rot}deg);z-index:${s.z ?? 1};background:${pc.plate ?? lg?.plate ?? "#fff"}">${inner}</div>`
    );
  }
  return `<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;background:radial-gradient(ellipse 70% 60% at 50% 46%,rgba(255,255,255,${spec.glow ?? 0.1}),transparent 70%),${spec.bg}}
.c{position:absolute;border-radius:${spec.radius ?? 14}px;overflow:hidden;
  box-shadow:0 34px 80px -12px rgba(0,0,0,${shadow}),0 8px 22px rgba(0,0,0,${shadow * 0.55})}
.c img{display:block;width:100%;height:100%;box-sizing:border-box}
</style><body>${cards.join("\n")}</body>`;
}

(async () => {
  const ids = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  for (const id of ids.length ? ids : Object.keys(specs)) {
    if (!specs[id]) throw new Error(`no spec for ${id}`);
    const name = `ar-${id.toLowerCase().replace("-", "")}-0`;
    shoot(name, await build(specs[id]), W, H);
    console.log(name);
  }
})();
