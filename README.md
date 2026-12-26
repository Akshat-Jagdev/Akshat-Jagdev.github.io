# Portfolio — Akshat Jagdev

A clean, zero-dependency portfolio site for software, backend and IoT roles. Plain HTML + CSS — loads instantly, no build step, free to host.

---

## What's on it

- **Home** (`index.html`): introduction, a light mixer built around the LED driver panel, projects, experience and contact.
- **Automotive** (`automotive.html`): the same work framed for vehicle software, data and test roles.

The mixer's channels and profiles are copied from `firmware/main.ino` in
[aquarium-led-driver](https://github.com/Akshat-Jagdev/aquarium-led-driver). Update both together.
Screenshots come from the projects running locally with demo or simulated data. They are shown in greyscale on the page and link to
the colour originals. The parking diagram is the state in `img/parking.webp`; the AeroCompute chart uses the strict comparison from
[Kaggle run 20261223T094853Z](https://github.com/Akshat-Jagdev/aerocompute-2028/blob/main/reports/kaggle-20261223T094853Z/summary.md);
the copper drawings are exported from the KiCad files.

## Design

Industrial editorial: ivory `#F3F1EB`, near-black `#171717`, vermilion `#CB3029` for data and interaction only.
[Archivo](https://github.com/Omnibus-Type/Archivo) sets titles and text, [IBM Plex Mono](https://github.com/IBM/plex) sets technical notes.
Both are SIL Open Font License, served from `fonts/`.

Scroll-linked motion (rising pictures, the pinned AeroCompute chart, the progress line) is CSS `animation-timeline`; browsers
without it show the finished page. `motion.js` plays the parking and fan-trip exhibits once and marks the section being read.
The tank and the Terrace Audio exhibit run from the script in `index.html`. All of this motion is off under reduced-motion settings.

The Terrace Audio exhibit uses the 61 ms delay from the live run on 24 December 2026, listed in the
[project README](https://github.com/Akshat-Jagdev/terrace-audio). Its waves and clicks are generated, not recorded.

## Evidence behind the less obvious skill tags

| Tag | Evidence (checked 9 Dec 2026) |
|---|---|
| TypeScript | `10-hrd-records-system/frontend/src/*.ts(x)` |
| GitHub Actions (CI) | `10-hrd-records-system/.github/workflows/ci.yml`, successful runs 17 Nov 2026 (UTC). No continuous deployment. |

Raspberry Pi, CAN bus and ELM327 are not listed: there is no code or hardware test behind them.

## Preview locally

```bash
open index.html
```
