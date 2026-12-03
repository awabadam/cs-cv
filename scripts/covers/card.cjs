// node scripts/covers/card.cjs [ids...] [--dry]
// The index-card covers of the products, set like the brand covers: no words, the brand's colour, one screen in
// the middle and a few more around it, cut off by the edges. Each spec in specs.cjs (and specs.local.cjs) with a
// `card` gets src/assets/work/card-<id>.webp at 1616×1212; the system cover stays on the project page. Renders
// with headless Firefox into out/; --dry stops there, before the webp export.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const { WORK, STUDIES, shoot } = require("./lib.cjs");

const local = fs.existsSync(path.join(__dirname, "specs.local.cjs")) ? require("./specs.local.cjs") : () => ({});
const dirs = { W: WORK + "/", C: STUDIES + "/" };
const specs = { ...require("./specs.cjs")(dirs), ...local(dirs) };

const W = 1616, H = 1212, ZOOM = 1.5;

/* A card: { pieces, bg (when not the system cover's), glow and light (the strength and rgb of the light behind
   the middle), shadow, ring (the hairline round each screen, light on a dark ground) }.
   A piece: { img, x, y, w, rot, crop: [x, y, w] as fractions of the image, ar: the frame's width over height
   (the image's own by default, so a crop is a zoom), phone: true for a phone }. x and y place its centre;
   the hero comes last so it sits on top. */
async function build(spec) {
  const c = spec.card;
  const parts = [];
  for (const p of c.pieces) {
    const m = await sharp(p.img).metadata();
    const r = m.width / m.height;
    const [cx, cy, cw] = p.crop ?? [0, 0, 1];
    const ar = p.ar ?? r;
    const h = p.w / ar;
    const iw = p.w / cw, ih = iw / r;
    parts.push(
      `<div class="${p.phone ? "ph" : "sc"}" style="left:${p.x - p.w / 2}px;top:${p.y - h / 2}px;width:${p.w}px;height:${h}px;transform:rotate(${p.rot ?? 0}deg)">` +
        `<div class="g"><img src="${p.img}" style="width:${iw}px;height:${ih}px;left:${-cx * iw}px;top:${-cy * ih}px"></div></div>`
    );
  }
  return `<!doctype html><html><head><meta charset="utf-8"><style>
html{zoom:${ZOOM}}
html,body{margin:0}
body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:${c.bg ?? spec.bg}}
body::before{content:"";position:absolute;inset:0;background:radial-gradient(55% 50% at 50% 50%,rgba(${c.light ?? "255,255,255"},${c.glow ?? 0.12}),transparent 72%)}
.sc,.ph{position:absolute;box-sizing:border-box}
.g{position:relative;width:100%;height:100%;overflow:hidden;background:#fff}
.g img{position:absolute;display:block;max-width:none}
.sc{border-radius:16px;box-shadow:0 50px 90px -40px rgba(0,0,0,${c.shadow ?? 0.5}),0 0 0 1px ${c.ring ?? "rgba(0,0,0,.06)"}}
.sc .g{border-radius:16px}
.ph{border-radius:56px;padding:12px;background:linear-gradient(145deg,#3a3734,#121110 40%,#0b0a09);
  box-shadow:0 0 0 1.5px rgba(255,255,255,.14) inset,0 60px 90px -40px rgba(0,0,0,${c.shadow ?? 0.5})}
.ph .g{border-radius:44px}
</style></head><body>
${parts.join("\n")}
</body></html>`;
}

(async () => {
  const args = process.argv.slice(2);
  const dry = args.includes("--dry");
  const ids = args.filter((a) => !a.startsWith("--"));
  for (const id of ids.length ? ids : Object.keys(specs).filter((k) => specs[k].card)) {
    if (!specs[id]?.card) throw new Error(`no card for ${id}`);
    const png = shoot(`card-${id}`, await build(specs[id]), W * ZOOM, H * ZOOM);
    const file = path.join(WORK, `card-${id}.webp`);
    if (!dry) await sharp(png).resize(W, H).webp({ quality: 86, effort: 6 }).toFile(file);
    console.log(dry ? png : file);
  }
})();
