// The archive covers (archive.cjs): per archive id, the ground (bg), the layout and the pieces, key piece first.
// A piece is an image of src/assets/work (ar-<key>.webp) shown whole, or with L a logo set on a plate of its own
// background; ar crops it to that shape, pad is the room around a logo. still: photographs and renders, which stay
// level, the key one larger.
const I = (key, o = {}) => ({ key, ...o });
const L = (key, o = {}) => ({ key, logo: true, ...o });

module.exports = {
  // Personal work
  "M-07": { bg: "#1d222c", still: true, pieces: [I("p25-4"), I("p02-1"), I("p09-1"), I("p04-1"), I("p05-1")] },
  "P-01": { bg: "#3a3029", still: true, pieces: [I("p01-2"), I("p01-1"), I("p01-4"), I("p01-3")] },
  "M-08": { bg: "#1f2a3d", still: true, pieces: [I("p03-1"), I("p12-1"), I("p23-1"), I("p03-2"), I("p03-3")] },
  "P-06": { bg: "#cdb991", layout: "fan", pieces: [I("p06-1"), I("p06-3"), I("p06-2")] },
  "P-10": { bg: "#3b342e", still: true, pieces: [I("p10-3"), I("p10-1"), I("p10-4"), I("p10-2")] },
  "M-12": { bg: "#1a2140", still: true, pieces: [I("p26-1"), I("p22-2"), I("p24-1"), I("p26-2"), I("p22-1")] },
  "M-13": { bg: "#34301e", still: true, pieces: [I("p31-2"), I("p19-1"), I("p31-3"), I("p19-3"), I("p31-4")] },
  "M-10": { bg: "#173d4c", layout: "sheet", pieces: [L("p21-1"), L("p48-1"), L("p35-1"), L("p50-1"), I("p21-3"), L("p21-4")] },
  "M-11": { bg: "#14204a", pieces: [I("p28-1"), I("p28-2"), I("p32-1"), I("p30-1"), I("p30-2")] },
  "P-39": { bg: "#3a1160", layout: "pair", pieces: [I("p39-3", { ar: 1.94 }), I("p39-1", { ar: 2.08 })] },

  // Boost
  "B-01": { bg: "#11444a", pieces: [I("b01-1"), I("b01-2"), I("b01-3")] },
  "B-08": { bg: "#5e1252", pieces: [I("b08-1"), I("b08-2"), I("b08-3"), I("b08-4")] },
  "B-09": { bg: "#f2c230", shadow: 0.3, pieces: [I("b09-1"), I("b09-3"), I("b09-2")] },
  "M-06": { bg: "#e2438f", pieces: [I("b22-1"), I("b20-1"), I("b22-4"), I("b22-2"), I("b20-3")] },
  "B-23": { bg: "#1d2a6e", layout: "pair", pieces: [I("b23-1"), I("b23-2")] },

  // Client work in Khartoum
  "K-02": { bg: "#2e7c87", pieces: [I("k02-1"), I("k02-2"), I("k02-4"), I("k02-3")] },
  "M-04": { bg: "#1f3561", pieces: [L("k05-1", { ar: 2, pad: 0.14 }), L("k03-1"), I("k04-1"), L("k10-1"), I("k10-2")] },
  "K-12": { bg: "#1f5a4b", pieces: [L("k12-2"), I("k12-1"), I("k12-6"), I("k12-3")] },
  "K-17": { bg: "#7e0f16", pieces: [I("k17-1"), I("k17-2"), I("k17-4"), I("k17-3")] },
  "K-13": { bg: "#2c8a45", layout: "pair", pieces: [I("k13-1"), I("k13-2")] },
  "M-02": { bg: "#0e5b54", pieces: [I("k15-1"), I("k14-1"), I("k14-4"), I("k15-2"), I("k15-3")] },
  "K-28": { bg: "#18aaa6", layout: "pair", pieces: [I("k28-1"), I("k28-2")] },
  "M-14": { bg: "#2e3440", layout: "sheet", pieces: [L("k25-1"), L("k34-4"), L("k37-1"), L("k38-1"), L("k25-3"), L("k37-2")] },
  "M-03": { bg: "#0b1152", pieces: [L("k20-1"), I("k21-1"), I("k21-2"), I("k20-2")] },
  "P-34": { bg: "#3d3128", still: true, pieces: [I("p34-1"), I("p34-2"), I("p34-4"), I("p34-3")] },
  "M-05": { bg: "#20324f", layout: "sheet", pieces: [L("k39-1"), L("k53-1"), L("k19-1"), L("k52-1"), L("k41-1"), I("k19-2")] },
  "K-45": { bg: "#8c1219", layout: "pair", pieces: [I("k45-1"), I("k45-2")] },
  "K-46": { bg: "#0d5a36", layout: "pair", pieces: [I("k46-1"), I("k46-2")] },
  "K-47": { bg: "#1f2a44", layout: "pair", pieces: [I("k47-1"), I("k47-2")] },
  "K-50": { bg: "#2f9650", pieces: [I("k50-1"), I("k50-2"), I("k50-3"), I("k50-4")] },
  "K-55": { bg: "#f2901c", shadow: 0.32, pieces: [I("k55-1"), I("k55-4"), I("k55-2"), I("k55-3")] },
  "K-58": { bg: "#f2c230", shadow: 0.4, pieces: [I("k58-2"), I("k58-1"), I("k58-4"), I("k58-7"), I("k58-5")] },
  "K-61": { bg: "#b5243a", shadow: 0.4, pieces: [I("k61-1"), I("k61-3"), I("k61-2"), I("k61-5")] },

  // University
  "U-02": { bg: "#4b7a2b", pieces: [I("u02-2"), I("u02-1"), I("u02-3"), I("u02-4")] },
  "M-01": { bg: "#b3141d", layout: "fan", pieces: [I("u08-1"), I("u07-1"), I("u07-3"), I("u07-2")] },
  "U-09": { bg: "#1f6a2e", pieces: [I("u09-2"), I("u09-1"), I("u09-4"), I("u09-3")] },
};
