# PLAN

## This cycle's goal
Ship a static Next.js informational site covering the two GKS features (Master's Degree Info, Life in Korea Info) so the next cohort can self-serve the info currently only available in person.

## Success criteria

Build criteria (this cycle):
- Both features live and navigable on desktop and mobile
- Master's Degree Info shows exactly 3 sections in order: Rules → Advantages → Disadvantages
- Life in Korea Info shows exactly 3 topics in order: Allowance → Language Year → Dark Side
- No login/sign-up, image/table recognition, or multilingual support included
- Deployed and reachable on Vercel

Impact criteria (from PRD, measured after launch during next cohort's cycle):
- Basic informational inquiries handled in person or by direct message drop by at least 50%
- Applicants can find core eligibility, allowance, and language-year details in under 3 minutes on the site
- At least 90% of surveyed cohort applicants report the site answered their main questions without needing to contact someone directly

## Open questions (need verified data before content is final)
- Current number of Afghan students enrolled at Korea University — needed if content wants to cite it as a data point (e.g. under Life in Korea Info or Advantages). Not verified; source it from Korea University's official international student stats before publishing.

## Tasks

1. Scaffold the Next.js project (per PRD tech stack: single project handling screens + API)
2. Set up `.env` and confirm it's git-ignored, since no keys should ever be committed
3. Define the site's page/navigation structure (home + two feature pages)
4. Build the shared page layout (header, nav, blue-toned trustworthy visual style, responsive for desktop/mobile)
5. Build the Master's Degree Info page with the 3 required sections (Rules, Advantages, Disadvantages) as bullet lists
6. Populate Master's Degree Info content
7. Build the Life in Korea Info page with the 3 required topics (Allowance, Language Year, Dark Side) as bullet lists
8. Populate Life in Korea Info content
9. Wire up navigation between home and the two feature pages
10. Responsive/cross-device pass (verify layout on mobile and desktop)
11. Deploy to Vercel and verify the live site
