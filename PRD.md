# GKS Service Planning Document (PRD)

- Author: Saif Saif
- Date: 2026/08/10

## 1) Background (problem definition)
*Who, in what work, experiences what inconvenience*

Afghan students applying to the GKS (Global Korea Scholarship) program need accurate, centralized information about the program but currently have no easy way to get it without visiting an office in person. This app is an informational site that provides GKS program details online, removing that in-person dependency.

## 2) Current approach and its limits
*How this is handled now, and what falls short*

Today, applicants rely on scattered sources — in-person office visits, word-of-mouth from past scholars, and informal social media groups — to learn about the Master's track requirements and what life in Korea is actually like. This is slow, inconsistent across sources, and leaves applicants without easy office access at a disadvantage.

## 3) Goals and expected impact (success criteria)
*In measurable numbers (processing time, number of inquiries, accuracy, etc.)*

- Reduce basic informational inquiries handled in person or by direct message by at least 50% during the next cohort's application cycle
- Applicants can find core eligibility, allowance, and language-year details in under 3 minutes on the site
- At least 90% of surveyed cohort applicants report the site answered their main questions without needing to contact someone directly

## 4) Users and the usage flow
*Who uses it and the order of use (with arrows)*

Afghan GKS applicant → opens site → chooses Master's Degree Info or Life in Korea Info → reviews the relevant sections (Rules → Advantages → Disadvantages, or Allowance → Language Year → Dark Side) → returns later during the application process to re-check details as needed

## 5) Key features (split into must / nice)
*Must-have features vs. nice-to-have features*

### 1) Master's Degree Info
- Description: Presents GKS Master's degree track information for Afghan applicants, organized into three sections — Rules, Advantages, and Disadvantages.
- Rules the AI must follow:
  - Must show exactly 3 sections in this fixed order: Rules → Advantages → Disadvantages
  - Each section must be bullet points, not paragraphs
  - Content must cover the Master's track only — no Bachelor's info mixed in here

### 2) Life in Korea Info
- Description: Covers practical realities of being a GKS scholar in Korea — the monthly allowance, the Korean language training year, and honest challenges ("dark side") of studying/living there.
- Rules the AI must follow:
  - Must cover exactly 3 topics in this fixed order: Allowance → Language Year → Dark Side (challenges)
  - Content must stay factual/practical, not promotional
  - Must not repeat eligibility/application content from Feature 1 — keep the two features separate

## 6) Scope and out-of-scope
*What will / won't be built in this exercise*

**In scope:**
- Master's Degree Info (Rules / Advantages / Disadvantages)
- Life in Korea Info (Allowance / Language Year / Dark Side)

**Out of scope:**
- Login/sign-up, image and table recognition, multilingual support

## 7) Security and privacy review
*The confidentiality level of the documents used, whether personal data is involved, how API keys are managed*

The site displays only static, publicly shareable informational content — no confidential documents are involved. No user accounts or personal data are collected, since login/sign-up is explicitly out of scope. Any API keys used for development or deployment must be stored in environment variables (`.env`, git-ignored) and never committed to the repository or exposed client-side.

## 8) Technology stack
*The set of tools used for development (fixed to Next.js in this course)*

- Next.js — Handle screen and server-side code (API) in a single project
- Reason for fixing: It is the same configuration used in the Part 1~2 exercises, and since we plan to deploy to Vercel in Part 5, this is to ensure continuity.
