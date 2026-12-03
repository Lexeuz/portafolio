# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS and vanilla JavaScript, no framework and no build step, split into small single-purpose scripts (same approach as the reference kenzakarly.com, which the owner asked to match technically). Deploy: GitHub Pages or Hostinger (undecided); either way plain static files. Domain alexander-e-adarme.com currently points to a Hostinger Horizons site that this replaces.

## Users

- **Primary: IT recruiters and hiring managers** screening a junior candidate for systems administration, Microsoft 365, L2 support and, later, IAM roles in Valencia, remote or EU. They skim in minutes, often after opening the link from a CV or LinkedIn, sometimes on a phone.
- Secondary: technical interviewers who open a project to check depth.

## Product Purpose

Personal portfolio of Alexander Adarme. It shows what he has actually built and operated, and the path he is on now, so a recruiter leaves convinced he can learn fast, finish things and run real systems. Success: the visitor contacts him or downloads the CV.

## Positioning

A junior sysadmin who has already shipped production software for real clients: an AI exam simulator (Redetakt) and a signed, self-updating desktop app used daily by a language school, plus a real Microsoft 365 rollout. Builder's evidence behind a systems profile, with a public, dated learning roadmap.

## Operating Context

- Interface language: Spanish by default, switchable to English and German (all three kept in sync).
- Linked from CV, LinkedIn (linkedin.com/in/alexander-adarme), GitHub (github.com/Lexeuz), Instagram (lexea_076).

## Capabilities and Constraints

Education must read clearly separated: studying now (UPV master), completed (UNIR), certificate, preparing (MD-102, SC-900, SC-300).

Sections: about (with downloadable CV), projects with filters and detail overlays, current path (roadmap), contact.

Projects, systems first:
- **Microsoft 365 for Sprachschule Loro** (freelance, nov 2026–now, remote, Münster DE): tenant, domain, licences, shared mailboxes; Gmail → Exchange Online migration with no data loss; SPF/DKIM/DMARC, MFA, Entra ID access control, GDPR; Claude assistant integrated with M365 under restricted Entra access.
- **it-lab** (github.com/Lexeuz/it-lab): documented lab with Windows Server, AD, Entra ID, Exchange Online, Intune, GLPI ticketing, PowerShell.
- **Redetakt** (Desktop\ProyectoFSP): FSP exam simulator for foreign doctors in Germany; AI patient and examiner (Anthropic), Azure Speech; Next.js 16, React 19, TS, Tailwind 4, next-intl ES/DE/EN, Postgres + Drizzle, Zod, Vitest, GitHub Actions. Beta; not an official exam.
- **FSP-Simulation for Sprachschule loro** (Lea's app): Windows desktop app (Electron, Vite, TS, zustand), offline, no AI; clients, appointments, calendar, live simulation, Korrekturbogen PDF, case library with JSON import, statistics; signed one-click updater; releases 1.3 → 4.0 (Nov 2026). Screenshots in Desktop\App Lea - Entwicklung\Capturas v2.
- **Client websites (WordPress)**: sprachschule-loro.com, treccolombia.com.co, distripolen.com.co.

Current path (Desktop\01 Carrera IT\Roadmap_Sistemas_IAM.html): 13 weeks, 2 Dec 2026 → 7 Mar 2027: hardware & Windows, networking, Windows Server & AD, support/tickets/Linux, M365 tenant, Entra ID & conditional access, Exchange Online, SharePoint/OneDrive/Teams, Intune ×2, PowerShell & Graph, MD-102 exam (22–28 Feb), portfolio & applications. Then SC-900, SC-300 and IAM (PIM, access reviews, entitlement management).

## Brand Commitments

- Name shown: Alexander Adarme (decided by Alex 2026-12-03; never "Eraso" on the site).
- Cybersecurity is part of his training, not his focus: certificates and practice labs appear only inside Education, never as projects, desk objects or badge skills (decided 2026-12-03). Existing logo and portrait on the old site (owner's own assets).
- Voice: warm, plain, first person, honest about being junior. No inflated claims.

## Evidence on Hand

- CV: Desktop\01 Carrera IT\CV_Alexander_Eraso.pdf. Education: Grado Ingeniería Informática (UNIR, 2021–2025); Máster MUITSS (UPV, 2026–now).
- Experience: freelance sysadmin & developer (Loro, 2026–now); freelance web developer (Mentor 360 and own projects, 2019–now); junior data analyst, Distripolen, Cali (Mar 2021–Nov 2022).
- Certificates: Google IT Automation with Python, Google Cybersecurity Professional, IBM Cybersecurity Analyst (shown under Education).
- Training practice (Education only): vulnerability lab (Nmap, OpenVAS, DVWA/OWASP Top 10) and a Python log analyser. Languages: Spanish native, English C1 (IELTS Academic), German B1 (TELC).
- Personal: former Colombian national-team athlete in taekwondo, basketball and athletics. Based in Valencia.
- Redetakt facts: 2,085 Fachbegriffe, 6 published cases, 16 case templates; screenshots in ProyectoFSP\shots.
- Absent, never invent: testimonials, client logos, user counts, metrics of impact, certifications not yet passed (SC-900, MD-102, SC-300 are planned, not earned).

## Product Principles

1. Evidence over adjectives: every claim points to something built, run or dated.
2. Systems first for the recruiter; the software work proves he can build and finish.
3. Honest about stage: junior, learning in public, dates shown.
4. A recruiter gets the essentials in one minute on a phone; depth waits behind each project.

## Accessibility & Inclusion

Three languages with correct `lang` per page state; keyboard-reachable overlays; all motion respects prefers-reduced-motion; readable on mobile.
