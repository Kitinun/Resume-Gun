// Renders the app to static HTML at build time and writes it into dist/index.html,
// so the first paint doesn't wait for JavaScript. Runs after both Vite builds.
import { readFileSync, writeFileSync } from "fs";
import { brotliCompressSync, constants, gzipSync } from "zlib";
import { pathToFileURL } from "url";

const MARK = '<div id="root"></div>';
const file = "dist/index.html";

const { render } = await import(pathToFileURL("dist-ssr/entry-server.js").href);
const template = readFileSync(file, "utf8");
if (!template.includes(MARK)) throw new Error(`prerender: ${MARK} not found in ${file}`);

let html = template.replace(MARK, `<div id="root">${render()}</div>`);

// Inline the stylesheet (~5 kB compressed) so first paint needs no extra round trip.
const CSS_LINK = /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/;
const css = html.match(CSS_LINK);
if (!css) throw new Error("prerender: stylesheet link not found");
html = html.replace(css[0], () => `<style>${readFileSync("dist" + css[1], "utf8")}</style>`);

// The page is fully painted without JS now, so let the portrait and fonts win the
// bandwidth on slow connections; the app bundle hydrates right after.
html = html.replace(/<(script type="module"|link rel="modulepreload")/g, '<$1 fetchpriority="low"');
writeFileSync(file, html);

// vite-plugin-compression already wrote these from the empty template: refresh them.
writeFileSync(`${file}.gz`, gzipSync(html, { level: 9 }));
writeFileSync(`${file}.br`, brotliCompressSync(html, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }));

console.log(`prerendered ${file}: ${(html.length / 1024).toFixed(1)} kB`);
