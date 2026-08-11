# DESIGN

Based on [PLAN.md](PLAN.md) — the GKS informational site (Master's Degree Info + Life in Korea Info).

## 1. Screen layout (what appears where)

### Shared layout (all pages)
- **Header (top, sticky)**: Site name/logo (GKS Info) on the left, nav links on the right — Home / Master's Degree Info / Life in Korea Info. Collapses to a hamburger menu on mobile.
- **Footer (bottom)**: One line — short disclaimer that this is unofficial/informational, not affiliated with NIIED/Korean government, plus last-updated date.

### Home screen (`/`)
- Hero area: one-line description of the site's purpose (matches PRD line 1) + short supporting sentence.
- Two large tappable cards, stacked on mobile / side-by-side on desktop:
  - Card 1 → "Master's Degree Info"
  - Card 2 → "Life in Korea Info"
- No other content — this screen is purely a router into the two features.

### Master's Degree Info screen (`/masters`)
- Page title: "Master's Degree Info"
- Three stacked sections, fixed order, each as a bullet list (no paragraphs):
  1. Rules
  2. Advantages
  3. Disadvantages
- Back-to-home link at the top or bottom.

### Life in Korea Info screen (`/life-in-korea`)
- Page title: "Life in Korea Info"
- Three stacked sections, fixed order, each as a bullet list:
  1. Allowance
  2. Language Year
  3. Dark Side (challenges)
- Back-to-home link at the top or bottom.

## 2. Data flow (input → processing → output)

This is a static informational site — there is no database, no user accounts, and no form submissions (per PRD out-of-scope).

- **Input**: The only "input" is the visitor clicking a nav link or a home-screen card (a route change) — there is no data entry.
- **Processing**: All Master's/Life-in-Korea content lives as hardcoded content in the Next.js project (plain text/objects in the page files, not a database). When a route loads, Next.js renders that page's content into HTML — no server computation, no external API calls, no fetching.
- **Output**: A fully-formed HTML page is served to the browser (fast, works even on slow connections — relevant since some applicants may have limited internet access).

Because there's no user data involved, there is nothing to secure beyond what's already noted in the PRD's security section (no secrets committed, `.env` git-ignored).

## 3. Tech choices

**Base (fixed, per PRD/PLAN): Next.js**, deployed to Vercel in Part 5.

Suggested additions on top of Next.js, each optional but recommended for this project:

| Tech | Why (plain-language) |
|---|---|
| **Tailwind CSS** | A shortcut for styling pages — instead of writing custom style rules by hand, you describe what you want ("blue background", "rounded corners") directly in the page code. Keeps the "blue-toned, trustworthy" look from the PLAN consistent across all three pages without extra style files to maintain. |
| **next/link + next/navigation** (built into Next.js, no install needed) | The built-in way Next.js moves you between Home / Master's / Life-in-Korea instantly, without a full page reload — makes the site feel fast and app-like. |
| **Vercel** (deployment target, already decided) | The hosting service that takes your Next.js code and makes it a live website with a public URL — free for a project this size. |

Not needed for this project (explicitly skipping, since the site has no user data or dynamic content):
- A database (there's nothing to store — content is fixed text)
- Authentication/login libraries (out of scope per PRD)
- A CMS (content is small and fixed enough to edit directly in code rather than through an admin panel)
