// Schooling build. Source of truth: school/index.html (the real app).
// Root index.html is only a redirect stub to school/ and must NOT be used as source.
// For every portal (super / teacher / parent = students) it writes:
//   - <portal>/index.html : the app + that portal's manifest, icons and title in <head>
//   - <portal>/sw.js      : its own service worker, with its own cache name
// Run: node build.js   (Vercel runs it on deploy)
const fs = require("fs"), crypto = require("crypto");

const SRC = "school/index.html";
const raw = fs.readFileSync(SRC, "utf8");

// Remove any head that an earlier build injected, so re-running never duplicates tags.
const CLEAN = '<meta charset="utf-8">';
const injected = /<meta charset="utf-8"><link rel="manifest"[\s\S]*?name="application-name"[^>]*>/;
const src = raw.replace(injected, CLEAN);
if (!src.includes(CLEAN)) throw new Error("build: charset tag not found in " + SRC);

const h = crypto.createHash("sha1").update(src).digest("hex").slice(0, 8);
const roles = {
  super:   { title: "Schooling Super Admin", short: "Super Admin" },
  teacher: { title: "Schooling Teacher",     short: "Teacher" },
  parent:  { title: "Schooling Student",     short: "Student" }
};
const swSrc = fs.readFileSync("sw.js", "utf8");
const MIN = 500000; // a real app page is ~1 MB; anything tiny means something went wrong

for (const d of Object.keys(roles)) {
  const r = roles[d];
  const head = CLEAN + '<link rel="manifest" href="manifest.webmanifest">'
    + '<link rel="icon" href="icon-192.png" type="image/png">'
    + '<link rel="apple-touch-icon" href="apple-touch-icon.png">'
    + '<meta name="apple-mobile-web-app-title" content="' + r.title + '">'
    + '<meta name="application-name" content="' + r.title + '">';
  const out = src.replace(CLEAN, head).replace(/<title>Schooling<\/title>/, "<title>" + r.title + "</title>");
  if (out.length < MIN) throw new Error("build: " + d + "/index.html is too small, aborting");
  fs.writeFileSync(d + "/index.html", out);
  fs.writeFileSync(d + "/sw.js", swSrc.replace(/const V="[^"]*";/, 'const V="schooling-' + d + '-' + h + '";'));
}
fs.writeFileSync("sw.js", swSrc.replace(/const V="[^"]*";/, 'const V="schooling-' + h + '";'));
console.log("built: super, teacher, parent synced from " + SRC + " (cache version " + h + ")");
