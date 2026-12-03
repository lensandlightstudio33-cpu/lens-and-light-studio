# Lens & Light Studio: rules for the agent

## Project
Website for Lens & Light Studio, a photography studio on Ihama Road, Benin City, Nigeria. Owner: Efosa Igbinedion. This is a student capstone project, so keep the code simple and well commented.

## The problem
Customers DM "how much for pictures?" without saying what shoot they want. Efosa loses leads and repeats himself. The site shows work by shoot type, helps undecided people with a 4-question quiz, and sends Efosa a clear summarized enquiry.

## NEVER RULE (highest priority)
The site, emails and chatbot NEVER state prices and NEVER confirm or promise a date. Allowed wording: "Efosa will contact you to agree your date and quote." Do NOT include passport photos anywhere.

## Business facts
- Hours: Monday to Saturday, 9am to 6pm. Closed Sundays.
- Phone/WhatsApp: 09021385970 (WhatsApp link: https://wa.me/2349021385970)
- Email: lensandlightstudio33@gmail.com
- Services: Portraits, Studio, Outdoor, Events, Pre-wedding. Outdoor slots are limited each day. Pre-wedding needs a planning call.

## Stack
Next.js (current stable, version pinned, App Router), TypeScript strict, Tailwind CSS, next/font, next/image, Zod. NO database, auth, CMS, UI kits or animation libraries. All content (services, quiz, hours, FAQ, contacts) lives in /data/content.ts. Only interactive parts are client components. Anything that reads the time or window renders after mount to avoid hydration errors.

## Design
Warm, editorial, premium and modern—like a considered photography studio, never a template. Colors: porcelain background #FFF9F5, white surface #FFFFFF, espresso text #2B211E, terracotta accent #A74A35, and rose-clay detail #E7B7A5. Headings: Playfair Display, with one terracotta word per headline. Body: Inter. Mobile-first, fast, perfect on phone and laptop. Scroll reveal via a small IntersectionObserver hook (items pop in one after another), disabled for prefers-reduced-motion.

## Working rules
1. Work on ONE phase at a time from CHECKLIST.md, then stop.
2. Before finishing a phase: run `npm run build` and fix all errors (never switch off type checks).
3. Tick the finished boxes in CHECKLIST.md.
4. Commit with a clear message and push to GitHub.
5. Never invent facts about the studio (awards, years, prices). Mark placeholder copy clearly.
6. Never store secrets in code. Use environment variables.

