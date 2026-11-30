// Shared by the cover scripts: paths, the fonts and a screenshot from headless Firefox.
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");

const ROOT = path.resolve(__dirname, "../..");
const WORK = path.join(ROOT, "src/assets/work");
const STUDIES = path.join(ROOT, "src/assets/images/case-studies");
const OUT = path.join(__dirname, "out");
const FONTS = path.join(__dirname, ".fonts");
fs.mkdirSync(OUT, { recursive: true });

const url = (file) => pathToFileURL(file).href;

/* Zalando Sans and DM Mono, as the site sets them: fetched once from Google Fonts (Latin only) into .fonts/,
   with a stylesheet the pages link to. */
async function fonts() {
  const css = path.join(FONTS, "fonts.css");
  if (fs.existsSync(css)) return url(css);
  fs.mkdirSync(FONTS, { recursive: true });
  const ua = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
  const sheet = await (
    await fetch("https://fonts.googleapis.com/css2?family=Zalando+Sans:wght@200..900&family=DM+Mono:wght@400;500", { headers: { "user-agent": ua } })
  ).text();
  let out = "";
  for (const face of sheet.split("@font-face").slice(1)) {
    if (!face.includes("U+0000-00FF")) continue;
    const src = face.match(/url\((.+?)\)/)[1];
    const name = path.basename(new URL(src).pathname);
    fs.writeFileSync(path.join(FONTS, name), Buffer.from(await (await fetch(src)).arrayBuffer()));
    out += "@font-face" + face.replace(src, name).replace(/\/\*.*?\*\/\s*$/s, "");
  }
  fs.writeFileSync(css, out);
  return url(css);
}

/* Writes the page to out/<name>.html and screenshots it at w×h to out/<name>.png. */
function shoot(name, html, w, h) {
  const page = path.join(OUT, `${name}.html`), png = path.join(OUT, `${name}.png`);
  fs.writeFileSync(page, html);
  fs.rmSync(png, { force: true });
  const profile = fs.mkdtempSync(path.join(OUT, "profile-"));
  try {
    execFileSync("firefox", ["--headless", "--profile", profile, `--window-size=${w},${h}`, "--screenshot", png, url(page)], { stdio: "ignore", timeout: 120000 });
  } catch {
    /* Firefox can exit with an error after writing the screenshot; the check below decides. */
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
  if (!fs.existsSync(png)) throw new Error(`no screenshot for ${name}`);
  return png;
}

module.exports = { ROOT, WORK, STUDIES, OUT, url, fonts, shoot };
