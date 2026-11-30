# Runway

## Product
When a young client starts to drift away, Runway helps an advisor spot it early and reach out with something useful, so the client stays instead of canceling.

## Files and owners

| File | Purpose | Owner |
|---|---|---|
| `index.html` | Home page, links to every page | TBD |
| `landing.html` | Public pitch | TBD |
| `start.html` | Start / onboarding | TBD |
| `at-risk-dashboard.html` | At-risk Dashboard: who is drifting and why | TBD |
| `result.html` | Result: outreach sent and outcome | TBD |
| `customers.html` | Customers: the firms that pay for Runway | Meier Kuepper |
| `styles.css` | Shared styles for every page | TBD |
| `data.js` | Shared sample data (`window.RUNWAY_DATA`) | TBD |
| `CLAUDE.md` | This file | TBD |
| `notes/` | Personal notes and extra files, anyone | Everyone |

Replace each `TBD` with the owner's name (and update the `Owner:` line on that page to match).

## Rules
1. **Plain HTML, CSS and JavaScript only.** No frameworks, no libraries, no build step. Pages must open directly in a browser.
2. **Every page uses `styles.css`, `data.js` and the same nav bar.** Copy the `<head>` links and the `<nav class="nav">…</nav>` block exactly from an existing page. If a page is added, add its link to the nav on every page (coordinate with each page's owner).
3. **Only edit your own file.** Need a change in someone else's file (including `styles.css` or `data.js`)? Ask its owner.
4. **Everyone may add their own files in `notes/`.** Put drafts, research and experiments there, named with your name (e.g. `notes/alex-ideas.md`).

## Shared conventions
- Colors, fonts and spacing come from the CSS variables at the top of `styles.css`; use them instead of hard-coded values.
- Buttons: `<a class="btn btn-primary">` (solid indigo pill) and `btn btn-secondary` (outlined pill).
- Risk labels: `<span class="badge badge-high|badge-medium|badge-low">`.
- Read sample data from `window.RUNWAY_DATA.clients` after the page loads (`data.js` is loaded with `defer`).
