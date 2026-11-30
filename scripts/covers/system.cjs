// node scripts/covers/system.cjs [ids...] [--dry]
// The system covers of the products and sites: a kicker, a headline, then the parts as a chain of their own
// screens joined by curves. Each id in specs.cjs (and specs.local.cjs, when present) gets a 4:3 cut for its index
// card (src/assets/work/cover-<id>.webp, 1616×1212) and a wide one for its page (pagecover-<id>.webp, 2112×960
// laid out, shot at 1.5×). Renders with headless Firefox into out/; --dry stops there, before the webp export.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const { WORK, STUDIES, fonts, shoot } = require("./lib.cjs");

const local = fs.existsSync(path.join(__dirname, "specs.local.cjs")) ? require("./specs.local.cjs") : () => ({});
const dirs = { W: WORK + "/", C: STUDIES + "/" };
const specs = { ...require("./specs.cjs")(dirs), ...local(dirs) };

/* zoom: how much larger the screenshot is than the layout. stagger: how far every other step drops (lowFirst
   drops the first). lines: the lines a label is given room for; spill: how far a phone's label may run into the
   gap after it. A spec's size overrides any of these for one cut. */
const SIZES = {
  thumb: { w: 1616, h: 1212, zoom: 1, pad: 104, head: 96, kick: 30, top: 480, bottom: 1110, gap: 84, label: 44, stagger: 48, headW: 1400, lines: 2, spill: 0.6 },
  wide: { w: 2112, h: 960, zoom: 1.5, pad: 112, head: 84, kick: 26, top: 392, bottom: 860, gap: 110, label: 31, stagger: 48, headW: 1640, lines: 2, spill: 0.6 },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

async function build(spec, size, fontsheet) {
  /* a cover of phones alone can take more of the height */
  const Z = { ...SIZES[size], ...spec.size?.[size] };
  /* The card is small on the index, so its cover keeps only the steps marked for it. */
  const s = { ...spec, nodes: spec.nodes.filter((nd) => size === "wide" || nd.thumb !== false) };
  const n = s.nodes.length;
  // natural ratios of the images
  for (const nd of s.nodes) if (nd.img && !nd.r) { const m = await sharp(nd.img).metadata(); nd.r = m.width / m.height; }
  // every card shares one height; widths follow each card's own frame ratio
  const ar = (nd) => nd.ar ?? (nd.kind === "phone" ? 0.5 : 1.45);
  const avail = Z.w - 2 * Z.pad;
  const labelH = Z.label * 1.2 * Z.lines + 46;
  let H = (avail - (n - 1) * Z.gap) / s.nodes.reduce((a, nd) => a + ar(nd), 0);
  H = Math.min(H, Z.bottom - Z.top - labelH - Z.stagger);
  const total = s.nodes.reduce((a, nd) => a + ar(nd) * H, 0) + (n - 1) * Z.gap;
  let x = Z.pad + (avail - total) / 2;
  const boxes = s.nodes.map((nd, i) => {
    const w = ar(nd) * H;
    const y = Z.top + (nd.dy ?? (i + (Z.lowFirst ? 1 : 0)) % 2) * Z.stagger;
    const b = { x, y, w, h: H, nd, i };
    x += w + Z.gap;
    return b;
  });
  const parts = [];
  for (const b of boxes) {
    const { nd } = b;
    let inner = "";
    if (nd.kind === "list") {
      /* the pills share one size: what the tallest list allows, and what its longest item allows across */
      const long = Math.max(...nd.items.map((t) => t.length));
      const fs = Math.min(Z.label * 0.9, H / (nd.items.length * 2.6), (b.w * 0.84) / (long * 0.56 + 2.3));
      inner = `<div class="items" style="--fs:${fs}px">${nd.items.map((t) => `<div class="li"><i></i>${esc(t)}</div>`).join("")}</div>`;
    } else {
      // crop: [x, y, w] as fractions of the image: the frame shows w of its width from (x, y)
      const [cx, cy, cw] = nd.crop ?? [0, 0, 1];
      const iw = b.w / cw, ih = iw / nd.r;
      inner = `<img src="${nd.img}" style="width:${iw}px;height:${ih}px;left:${-cx * iw}px;top:${-cy * ih}px">`;
    }
    parts.push(`<div class="card ${nd.kind ?? "screen"}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px">${inner}</div>`);
    const lw = nd.kind === "phone" ? b.w + Z.gap * Z.spill : b.w;
    parts.push(`<div class="label" style="left:${b.x}px;top:${b.y + b.h + 26}px;width:${lw}px"><b>${String(b.i + 1).padStart(2, "0")}</b>${esc(nd.label)}</div>`);
  }
  // connectors: right middle of one card to left middle of the next, as a soft S
  const paths = [];
  for (let i = 0; i < boxes.length - 1; i++) {
    const a = boxes[i], b = boxes[i + 1];
    const x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x, y2 = b.y + b.h / 2;
    const mx = (x1 + x2) / 2;
    paths.push(`<path d="M${x1 + 10},${y1} C${mx},${y1} ${mx},${y2} ${x2 - 18},${y2}"/>`);
    paths.push(`<circle class="from" cx="${x1 + 10}" cy="${y1}" r="7"/>`);
    paths.push(`<path class="tip" d="M${x2 - 30},${y2 - 10} L${x2 - 16},${y2} L${x2 - 30},${y2 + 10}"/>`);
  }
  const head = s.head.map(esc).join("<br>");
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${fontsheet}"><style>
html{zoom:${Z.zoom}}
html,body{margin:0}
body{width:${Z.w}px;height:${Z.h}px;overflow:hidden;position:relative;background:${s.bg};color:${s.ink};font-family:"Zalando Sans",sans-serif;
  --accent:${s.accent};--card:${s.card ?? "#fff"};--wash:${s.wash ?? "rgba(255,255,255,.08)"};--soft:${s.soft}}
body::before{content:"";position:absolute;inset:0;background:radial-gradient(110% 80% at 15% 0%,rgba(255,255,255,${s.glow ?? 0.1}),transparent 62%)}
.kick{position:absolute;left:${Z.pad}px;top:${Z.pad}px;font-family:"DM Mono",monospace;font-size:${Z.kick}px;letter-spacing:.08em;text-transform:uppercase;color:var(--soft)}
.head{position:absolute;left:${Z.pad}px;top:${Z.pad + Z.kick * 2.1}px;width:${Z.headW}px;font-size:${Z.head}px;line-height:1.04;letter-spacing:-.01em;text-transform:uppercase;font-weight:400}
.card{position:absolute;overflow:hidden;border-radius:${size === "thumb" ? 22 : 20}px;background:var(--card);
  box-shadow:0 30px 60px -28px rgba(0,0,0,${s.shadow ?? 0.45}),0 0 0 1px rgba(0,0,0,.06)}
.card img{position:absolute;display:block;max-width:none}
.card.phone{border-radius:40px;box-shadow:0 30px 60px -28px rgba(0,0,0,${s.shadow ?? 0.45}),0 0 0 7px ${s.bezel ?? "#0d0d0f"}}
.card.list{background:var(--wash);box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--accent) 55%,transparent);display:flex;align-items:center}
.items{padding:0 8%;display:flex;flex-direction:column;gap:calc(var(--fs) * .55);width:100%;box-sizing:border-box}
.li{display:flex;align-items:center;gap:calc(var(--fs) * .45);font-size:var(--fs);line-height:1.1;font-weight:500;padding:calc(var(--fs) * .46) calc(var(--fs) * .66);border-radius:999px;background:${s.chip ?? "rgba(255,255,255,.1)"};white-space:nowrap}
.li i{flex:none;width:calc(var(--fs) * .36);height:calc(var(--fs) * .36);border-radius:50%;background:var(--accent)}
.label{position:absolute;font-size:${Z.label}px;line-height:1.2;font-weight:500;letter-spacing:-.005em}
.label b{display:block;font-family:"DM Mono",monospace;font-weight:400;font-size:${Z.kick * 0.9}px;letter-spacing:.08em;color:var(--accent);margin-bottom:8px}
svg{position:absolute;inset:0;overflow:visible}
svg path{fill:none;stroke:var(--accent);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
svg circle{fill:var(--accent)}
</style></head><body>
<div class="kick">${esc(s.kicker)}</div>
<div class="head">${head}</div>
<svg width="${Z.w}" height="${Z.h}">${paths.join("")}</svg>
${parts.join("\n")}
</body></html>`;
}

(async () => {
  const args = process.argv.slice(2);
  const dry = args.includes("--dry");
  const ids = args.filter((a) => !a.startsWith("--"));
  const fontsheet = await fonts();
  for (const id of ids.length ? ids : Object.keys(specs)) {
    if (!specs[id]) throw new Error(`no spec for ${id}`);
    for (const size of ["thumb", "wide"]) {
      const Z = { ...SIZES[size], ...specs[id].size?.[size] };
      const png = shoot(`${id}-${size}`, await build(specs[id], size, fontsheet), Z.w * Z.zoom, Z.h * Z.zoom);
      const file = path.join(WORK, `${size === "thumb" ? "cover" : "pagecover"}-${id}.webp`);
      if (!dry) await sharp(png).webp({ quality: size === "thumb" ? 86 : 84, effort: 6 }).toFile(file);
      console.log(dry ? png : file);
    }
  }
})();
