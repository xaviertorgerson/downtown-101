// Rewrites the two generated blocks in index.html from the list in its script:
// the plain HTML copy of the list inside <main> (what a reader without JavaScript,
// a search engine or an AI crawler gets) and the schema.org ItemList in <head>.
// Run after changing the list: node tools/static.mjs (add --check to only verify).
import { readFileSync, writeFileSync } from "node:fs";
const file = new URL("../index.html", import.meta.url);
let html = readFileSync(file, "utf8");
const grab = (name) => {
  const m = html.match(new RegExp("^const " + name + "=([\\s\\S]*?);\\s*$", "m"));
  if (!m) throw new Error("no " + name);
  return Function("return " + m[1])();
};
const SECS = grab("SECS"), HOODS = grab("HOODS"), P = grab("P");
if (P.length !== 101) throw new Error("expected 101 places, found " + P.length);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const hood = (k) => { if (!HOODS[k]) throw new Error("no hood " + k); return HOODS[k]; };

let out = '<div class="plain">\n<p>101 places to eat in downtown Manhattan, in ten groups. Three stars: cross town for it. Two: go when the mood fits. One: good to know.</p>\n';
SECS.forEach((sec, i) => {
  out += "<h2>" + esc(sec) + "</h2>\n<ul>\n";
  P.filter((p) => p[1] === i).forEach((p) => {
    out += "<li><b>" + esc(p[0]) + "</b> (" + esc(hood(p[2])) + ", " + "$".repeat(p[3]) + ", " + "★".repeat(p[4]) + "). "
      + esc(p[7]) + " Order: " + esc(p[8]) + ". " + esc(p[9]) + "</li>\n";
  });
  out += "</ul>\n";
});
out += "</div>";

const ld = {
  "@context": "https://schema.org", "@type": "ItemList",
  name: "Downtown 101", description: "101 places to eat in downtown Manhattan, as a checklist to work through.",
  url: "https://xlt.pw/downtown-101/", numberOfItems: P.length,
  author: { "@type": "Person", name: "Xavier Torgerson", url: "https://xlt.pw/" },
  itemListElement: P.map((p, i) => ({ "@type": "ListItem", position: i + 1,
    item: { "@type": "Restaurant", name: p[0], servesCuisine: p[5], priceRange: "$".repeat(p[3]), description: p[7],
      address: { "@type": "PostalAddress", addressLocality: hood(p[2]), addressRegion: "NY", addressCountry: "US" } } })),
};
const swap = (name, body) => {
  const re = new RegExp("(<!-- " + name + ":start -->)[\\s\\S]*?(<!-- " + name + ":end -->)");
  if (!re.test(html)) throw new Error("no marker " + name);
  html = html.replace(re, (_, a, b) => a + "\n" + body + "\n" + b);
};
swap("plain", out);
swap("ld", '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, "\\u003c") + "</script>");
if (process.argv.includes("--check")) {
  if (html !== readFileSync(file, "utf8")) { console.error("index.html is stale: run node tools/static.mjs"); process.exit(1); }
  console.log("up to date");
} else {
  writeFileSync(file, html);
  console.log("wrote " + P.length + " places");
}
