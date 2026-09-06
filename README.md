# Portfolio — Akshat Jagdev

A clean, zero-dependency portfolio site showcasing all 9 projects with their **verified numbers**. Plain HTML + CSS — loads instantly, no build step, free to host.

---

## What's on it

- **Hero** — name, title, and the three headline numbers (27k msg/sec, 99.6% latency reduction, 1.4ms over 1M rows).
- **Skills** — grouped by Web / IoT / Automotive / Core.
- **Featured projects** — 07, 08, 09 (the job-market matches) with their metrics.
- **All projects** — all 9 cards, each with its verified number and a link to the A-Z README.
- **Contact** — email, GitHub, LinkedIn.

---

## Before you share it

Edit `index.html` and replace the placeholders:

1. **Email** — `mailto:you@example.com` → your real email.
2. **GitHub** — `https://github.com/your-github` → your profile.
3. **LinkedIn** — `https://linkedin.com/in/your-linkedin` → your profile.
4. **Name** — the `<h1>` says "Akshat Jagdev" — keep or change.

---

## How to host it free (GitHub Pages)

1. Create a GitHub repo named `your-username.github.io`.
2. Upload the `portfolio/` folder contents (`index.html` + `styles.css`) to the repo root.
3. Go to **Settings → Pages → Source → main branch** → Save.
4. Your site is live at `https://your-username.github.io` in ~1 minute.

**Note:** the project README links use relative paths (`../01-performance-optimization/README.md`). If you upload only the portfolio folder, those links break. Two options:

- **Option A (recommended):** upload the whole `projects/` folder to GitHub so the README links work. The portfolio lives at `portfolio/index.html`.
- **Option B:** remove the README links from the cards and just show the numbers.

---

## Preview locally

```bash
cd ~/Desktop/projects/portfolio
open index.html
```

No server needed — it's static.
