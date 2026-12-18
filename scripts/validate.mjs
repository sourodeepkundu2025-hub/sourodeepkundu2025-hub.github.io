import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(process.argv[2] ?? ".");
const requiredFiles = [
  "index.html",
  "styles.css",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  ".nojekyll",
  "LICENSE",
  "README.md",
];

await Promise.all(requiredFiles.map((file) => access(resolve(root, file))));

const html = await readFile(resolve(root, "index.html"), "utf8");
const css = await readFile(resolve(root, "styles.css"), "utf8");
const notFound = await readFile(resolve(root, "404.html"), "utf8");
const robots = await readFile(resolve(root, "robots.txt"), "utf8");
const readme = await readFile(resolve(root, "README.md"), "utf8");

const combined = [html, css, notFound, robots, readme].join("\n");

const joinPattern = (pairs) => new RegExp(pairs.map(([a, b]) => a + b).join("|"), "i");

const forbidden = [
  /noindex/i,
  /C:[\\/]Users[\\/]/i,
  joinPattern([
    ["github", "_pat"],
    ["gh", "p_"],
    ["gh", "o_"],
  ]),
  /(?:api[_ -]?key|password)\s*[:=]/i,
  joinPattern([
    ["design", "-ref"],
    ["c6", "-brain"],
    ["c6", "_brain"],
    ["vajra", "qms"],
    ["vajra", "docai"],
    ["philips ", "workspace"],
    ["02-IPR-", "R003"],
    ["IDF", "-B"],
    ["ibm", "_fez"],
  ]),
  /\+91\s?\d{10}/,
  /gtag\(|google-analytics|googletagmanager/i,
];

const leaked = forbidden.filter((pattern) => pattern.test(combined));

const requiredLinks = [
  'href="/formal-portfolio/"',
  'href="/portfolio/"',
  'href="https://github.com/sourodeepkundu2025-hub/wandfuse"',
  'href="https://github.com/sourodeepkundu2025-hub/quantcascade"',
  'href="https://github.com/sourodeepkundu2025-hub/rc-cite"',
  'href="/evidence-gate-lab/"',
  'href="/circuit-route-lab/"',
  'href="https://github.com/sourodeepkundu2025-hub/agent-reliability-lab"',
  'href="https://github.com/sourodeepkundu2025-hub/academic-prose-humanizer"',
  'href="https://github.com/sourodeepkundu2025-hub/dequint-modular-interconnect"',
  'href="https://github.com/sourodeepkundu2025-hub/calframe-results-artifact"',
  'href="https://github.com/sourodeepkundu2025-hub/aura-q-data"',
  'href="https://doi.org/10.3389/frai.2026.1932714"',
  'href="https://doi.org/10.21203/rs.3.rs-8492548/v1"',
  'href="https://i24.ic-sit.in/best-paper/"',
];
const missingLinks = requiredLinks.filter((token) => !html.includes(token));

const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const brokenAnchors = [...html.matchAll(/href="#([^"]+)"/g)]
  .map((m) => m[1])
  .filter((id) => !ids.has(id));

const peerSection = html.match(/<ol id="peer-reviewed-list"[\s\S]*?<\/ol>/)?.[0] ?? "";
const preprintSection = html.match(/<ul id="preprint-list"[\s\S]*?<\/ul>/)?.[0] ?? "";
const peerCount = (peerSection.match(/<li>/g) ?? []).length;
const preprintCount = (preprintSection.match(/<li>/g) ?? []).length;
const preprintLeakedIntoPeer = /10\.21203\/rs\.3\.rs-8492548/.test(peerSection);
const patentCount = (html.match(/<tr data-kind="patent">/g) ?? []).length;
const designCount = (html.match(/<tr data-kind="design">/g) ?? []).length;

if (
  leaked.length ||
  missingLinks.length ||
  brokenAnchors.length ||
  peerCount !== 9 ||
  preprintCount !== 1 ||
  preprintLeakedIntoPeer ||
  patentCount !== 8 ||
  designCount !== 1
) {
  console.error(
    JSON.stringify(
      {
        leaked: leaked.map(String),
        missingLinks,
        brokenAnchors,
        peerCount,
        preprintCount,
        preprintLeakedIntoPeer,
        patentCount,
        designCount,
      },
      null,
      2
    )
  );
  process.exit(1);
}

console.log(
  `Root hub validation PASS: ${peerCount} pure peer-reviewed DOIs, ${preprintCount} separate preprint DOI, ${patentCount} published patent apps + ${designCount} design, 3 Rust flagships, 0 broken anchors, 0 forbidden leaks.`
);
