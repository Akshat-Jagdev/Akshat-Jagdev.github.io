# Portfolio — Akshat Jagdev

A clean, zero-dependency portfolio site for junior backend / API roles. Plain HTML + CSS — loads instantly, no build step, free to host.

---

## What's on it

- **Home** (`index.html`): introduction, a light mixer built around the LED driver panel, projects, experience and contact.
- **Automotive** (`automotive.html`): the same work framed for vehicle software, data and test roles.

The mixer's channels and profiles are copied from `firmware/main.ino` in
[aquarium-led-driver](https://github.com/Akshat-Jagdev/aquarium-led-driver). Update both together.
Screenshots come from the projects running locally with demo or simulated data. The typeface is
[Overpass](https://github.com/RedHatOfficial/Overpass) (SIL Open Font License), served from `fonts/`.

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
