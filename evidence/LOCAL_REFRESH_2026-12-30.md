# Portal local refresh — 2026-12-30

Local **2.8.0** candidate synchronized with the three local **2.6.0** (`2026-12-30`) child catalog previews (`candidate/repos/{Foundation_models,Autonomous_Agents,Coding_Agents}/`). `release_ref` remains `null`. Nothing was committed to shared branches, pushed, or published.

## Synchronized catalogs

| Catalog | Prior published (2.7.1 / Dec 2026) | Candidate (2.8.0 / 2026-12-30) | Data distribution SHA-256 |
|---|---:|---:|---|
| Biological Foundation Models | 601 (`v2.5.1`, 2026-12-20) | **624** (`v2.6.0`, 2026-12-30) | `1d6f52c192b3fb4748b34923b4676b11c441cf72f3df0c59fd5e03c4bd297f59` |
| Autonomous Science Agents | 697 (`v2.5.3`, 2026-12-20) | **741** (`v2.6.0`, 2026-12-30) | `cfc6f4245e26db319ce9d54e2f2a506a0c67a66b8da5001dee5d8e5aab572bf5` |
| AI Coding & Data Agents | 80 (`v2.5.1`, 2026-12-18) | **82** (`v2.6.0`, 2026-12-30) | `0916b3d7ddd219ebb01a9d588d11a18942eef466eacb903d0645e1b2fade9b51` |

- **Portal lock (`child_catalogs.lock.json`) SHA-256:** `5c092201ae993193c3da02d1a06a8878ae98fad7da2198248269f46adc7743ff`
- **Linked Navigator Explorer (`research-tool-navigator/search/001ec1ec676a0e54f616b193a5e5f0c9b1390266d197ff45c40f2cd82ef78ca6/Explore.html`) SHA-256:** `001ec1ec676a0e54f616b193a5e5f0c9b1390266d197ff45c40f2cd82ef78ca6`
- **Linked Navigator catalogue manifest SHA-256:** `07442e2866676e1a623d342d931c5d013ecd653813bfeaedaca41289e323a0a7`

`python3 -B sync_catalogs.py --version 2.8.0 --date 2026-12-30` derived counts, versions, dates, and SHA-256 digests directly from the real sibling child checkouts under `candidate/repos/`, updating `catalog.json`, `child_catalogs.lock.json`, `metadata.jsonld`, embedded JSON-LD and visible cards in `index.html`, and `sitemap.xml` (preserving `llms.txt` links and all six related resources).

The Research Tool Navigator browser-search entry (`Navigator_Clear/portal/entry.{html,css,js}`) was adapted into `index.html`, `assets/portal.css`, and `assets/search-entry.js` with relative paths `research-tool-navigator/search/<sha256>/{Explore.html,release.json}` matching both the assembled local preview (`candidate/site/`) and the GitHub Pages root layout. A second `sync_catalogs.py --version 2.8.0 --date 2026-12-30` run confirmed byte-for-byte idempotency across all synchronized files.

Child audit notes live in each sibling checkout: `Foundation_models/evidence/DISCOVERY_AUDIT_2026-12-30.md`, `Autonomous_Agents/evidence/DISCOVERY_AUDIT_2026-12-30.md`, and `Coding_Agents/evidence/LIVE_AUDIT_2026-12-30.md`.

## Checks

- `python3 -B -m unittest discover -s tests -v`: **15/15 PASS**.
- `python3 -B validate_portal.py`: **PASS (`0 errors, 1 warning`)** — only expected draft warning (`portal release_ref remains null until an explicitly authorized immutable release exists`).
- `python3 -B validate_portal.py --release`: **Expected pending fail (`1 error`)** — fails solely on `release_ref: null` until explicit publication authorization and immutable `v2.8.0` tag creation.
- `python3 -B validate_portal.py --remote`: **Expected pending fail (`12 errors, 1 warning`)** — public GitHub Pages still serves the published December child distributions (`601`, `697`, `80`). Publish and verify the three child sites first, rerun `--remote`, verify deployed Navigator assets, and activate Portal last.
- `git diff --check`: clean.
- Local HTTP verification covered the portal, finder, guide and the three updated coding records at 1360, 390 and 320 pixels. The search link also stayed disabled when supplied with a mismatched child lock.

## Navigator evidence check

The active Explorer and downloadable package use the same search data. The local site includes only the selected browser version. Unpublished earlier previews and private review files stay outside the distribution. Check for the full reading receipt on the selected build and verify the actual release snapshot before publishing.
