# sourodeepkundu2025-hub.github.io

Root GitHub Pages research and systems hub for **Sourodeep Kundu** (`https://sourodeepkundu2025-hub.github.io/`).

This public, zero-dependency static site resolves the root GitHub Pages domain permanently on GitHub Free and connects visitors directly to:

- **Formal Academic Portfolio:** `https://sourodeepkundu2025-hub.github.io/formal-portfolio/`
- **Visual Web Résumé:** `https://sourodeepkundu2025-hub.github.io/portfolio/`
- **Flagship Rust Search ML Suite:** `wandfuse`, `quantcascade`, and `rc-cite`
- **Public Research Labs & Artifacts:** `evidence-gate-lab`, `circuit-route-lab`, `agent-reliability-lab`, `academic-prose-humanizer`, `dequint-modular-interconnect`, `dequint-research`, `calframe-results-artifact`, `aura-q-data`, and `claude-cli-guide`
- **Verified Publications & Gazette IP:** 9 pure peer-reviewed DOIs (strictly separated from the sole-authored Research Square preprint `Q-PACT`), 8 CGPDTM-published Indian patent applications, and Indian Industrial Design `435501-001`

## Local Validation

Requires Node.js 22+ (zero npm packages needed):

```powershell
node scripts/validate.mjs
```

## Deployment

This public user-site repository deploys directly from `main` (`/`) via native GitHub Pages static publishing (`.nojekyll` disables Jekyll processing; `index.html`, `styles.css`, `404.html`, `robots.txt`, and `sitemap.xml` are served directly from root). Run `node scripts/validate.mjs` before opening or merging a Pull Request into `main`.

## License

MIT License — see [LICENSE](LICENSE).
