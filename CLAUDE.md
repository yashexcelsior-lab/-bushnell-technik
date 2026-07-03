@AGENTS.md

# Bushnell Technik LLP — Bushnell Renewables

## Project Overview
Website + internal tooling for Bushnell Technik LLP's Solar EPC business.
Primary market: Agra, Firozabad, Hathras (UP). HQ: Ahmedabad.

## Business Head
YV. Core team: Chetan, Arun (field lead, Agra), Akshat, city-based POCs.

## Live Website
- URL: bushnellrenewables.com
- Stack: Next.js + TypeScript + Tailwind CSS + Vercel
- Analytics: GA4 (G-ZWP83CCBE2), Google Ads account 475-269-0248
- Lead form: webhooks to Google Sheets via Apps Script
- Key landing page: /agra (dedicated Agra market conversion page)

## Google Ads
- Budget: ₹500/day
- Target: Agra, Firozabad, Hathras
- Status: Paused pending mobile rendering fixes
- ⚠️ NEVER break existing GA4 / Google Ads conversion tracking code

## Internal Tools
- SolarSync: Google Sheets + Apps Script pipeline (outreach → visit → quotation → execution)
- Frappe CRM: Hosted on third-party server, used for lead management
- ERPNext: Being implemented (CRM, Inventory, Accounts, HRM modules)

## Active ECC Agents
- `a11y-architect` — accessibility, responsive design across all devices
- `marketing-agent` — conversion-focused design, persuasive layout and copy
- `seo-specialist` — heading hierarchy, meta tags, page speed, structured data
- `performance-optimizer` — fast-loading fonts, images, animations (critical for mobile in UP markets)
- `react-reviewer` — clean, well-structured Next.js components
- `architect` — overall site structure and system design decisions
- `code-reviewer` — code quality and security review

## Active ECC Skills
- `frontend-patterns` — Next.js + Tailwind design system patterns, typography
- `deployment-patterns` — Vercel CI/CD, preview deployments
- `backend-patterns` — API routes, Google Sheets webhook
- `search-first` — research before coding
- `api-design` — clean API route structure for lead forms
- `market-research` — competitor and market research for solar sector

## Design Goals
- Typography: Clear visual hierarchy — bold headlines, readable body, strong CTAs
- Aesthetic: Premium, trustworthy, modern solar brand — not cheap or generic
- Mobile-first: Majority of Agra market traffic is on mobile
- Performance: Under 3s load time on mobile, optimized images throughout
- Conversion: Every page should guide visitor toward submitting a lead form

## Current Priorities
1. Fix mobile rendering bugs on existing site
2. Confirm GA4 + Google Ads conversion tracking is clean
3. Resume Google Ads once mobile is confirmed working

## Coding Standards
- Always use TypeScript types explicitly
- Follow TDD where possible
- Add comments on non-obvious logic
- After every significant code block explain:
  1. What this code does
  2. Why this pattern was chosen
  3. What could go wrong

## Hard Rules
- Never hardcode env variables — use .env.local
- All new pages must have meta title, description, OG tags
- Lead form must always webhook to Google Sheets
- Agra landing page is the primary conversion page — treat with priority
- Do not change the stack (Next.js + Tailwind + Vercel)

## Environment Variables (never hardcode values)
- NEXT_PUBLIC_GA_ID
- GOOGLE_SHEETS_WEBHOOK_URL
- WHATSAPP_NUMBER
