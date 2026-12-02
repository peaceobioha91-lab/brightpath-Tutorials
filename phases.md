# phases.md: BrightPath build plan (project tracker for every AI tool)

> Read PRD.md, design.md and CLAUDE.md first. This file is the project tracker. Any AI tool must read STATUS, continue from the next unticked box, tick what it finishes, and update STATUS.
> **RULE:** Before finishing any phase, show me the phase checklist and wait for me to tick it. Do not start the next phase until I say "go".

## Tutor's rules (apply to every phase)
1. **Plan first. Never tell a tool "build everything".** One small piece at a time.
2. **Hello world first.** Connect GitHub and hosting (Vercel) before building anything real, so something is always live.
3. **Push to GitHub after every small piece** (hero, then push, then live; next section, push, live). Better to have 10 out of 200 live than 0.
4. **Test your own work before anyone else sees it.** Run two full self-tests before demo day. Then ask teammates to test harshly and look for tiny details.
5. **Required features first. Extras only after the required list is done and live.**
6. **If a tool runs out of credits,** log in to another, connect it to the same GitHub repo, and use the tool-switch prompt below.
7. **Different tools can build different pages** (v0, Codex, OpenCode, Bolt, Lovable). Each pushes to GitHub, then one tool joins everything. Never let two tools edit the same file at once.
8. When stuck, ask questions early. Do not struggle alone.

## STATUS (update after every piece, then push)
- **Current phase:** Phase 6 (Botpress live; final checklist and screenshots remain)
- **Done:** Phase 0 (planning files on GitHub); Phase 1 complete (Next.js/TypeScript/Tailwind hello page tested, pushed, and production-deployed); Phase 2 six-page skeleton implemented, tested, pushed, and production-verified; Phase 3 content implemented and deployed; Phase 4 Register button deployed and phone-tested; Phase 6 FAQ drafted, Botpress configured, FAQ indexed, bot published, and the webchat deployed and verified live with a JAMB fee answer; seven emulator questions answered correctly; enquiry form explicitly deferred to a later extra
- **Last tool used:** Codex
- **Last push to GitHub:** Commit `280cd10` (`Add Botpress webchat integration`) pushed to `main`; Vercel production deployment verified live on 2 December 2026. The live chat launcher opened and answered “What is the monthly JAMB fee?” with ₦15,000. The user set the WhatsApp environment variable in Vercel and confirmed the Register link opens WhatsApp with its message on a phone.
- **Live link:** `https://brightpath-tutorials.vercel.app`; homepage Register link and Visit us WhatsApp contact verified in production on 30 November 2026. Homepage, About, Programmes, Timetable, Teachers, and Contact were also verified in production on 30 November 2026. All six original routes were previously opened and verified on 25 November 2026.
- **Notes for the next tool:** The user chose Botpress for Phase 6; do not configure Chatbase. The FAQ is in `chatbot-faq.md` and is indexed in Botpress. The main Workflow Autonomous Node instructions follow PRD section 8 and its NEVER RULES. The Botpress bot is published; its webchat identity is “BrightPath Tutorials” and its primary color is Deep Purple `#32145A`. The site-wide Webchat launcher in `components/botpress-webchat.tsx` is deployed and verified on the production homepage; a live JAMB fee question returned ₦15,000. `npx next build --webpack` compiled and type-checked; the default Turbopack build hit an internal worker-process error in this environment. Emulator checks passed for the monthly JAMB fee, weekend timetable, Post-UTME subjects, location, registration guidance, score refusal, and progress concern handoff. Still save screenshots of the required test answers and finish the Phase 6 checklist. The user chose to defer image selection and broader UI refinement until the core project is complete. Phase 5 imagery remains unfinished; do not add photos until the user supplies or approves Nigerian/Edo-context images. The website enquiry form remains deferred; do not tell visitors it is available. The WhatsApp number is in ignored local `.env.local` and Vercel, never tracked files. Approved monthly fees are synchronized across project documentation.

## Tool-switch prompt (paste into a new tool)
> Read PRD.md, design.md, CLAUDE.md and phases.md. Check STATUS to see where we stopped, update it, and continue with the next unticked item. Plan first and wait for my "go".

## Key dates
- Demo day: **Monday** (tutor said there is no internal demo day before it). Wrap up by Sunday so something good is already live.
- Original brief said publish on Friday. Confirm with the tutor whether Friday is still the hand-in.

---

## Phase 0: Setup (DONE)
- [x] GitHub repo `brightpath-Tutorials` with PRD.md, phases.md, design.md, CLAUDE.md, AGENTS.md, client-information.md
- [x] design.md updated to the purple and lavender palette, typography, and imagery guidance and committed on GitHub

## Phase 1: Hello world, live (DONE)
- [x] Create the Next.js, TypeScript and Tailwind project (centered "BrightPath Tutorials" heading; production build and desktop/mobile browser checks passed)
- [x] Push Phase 1 implementation to GitHub `main` (commit `b237fe08a340e25f66e2b1bafd7d33fb36bd69b7`)
- [x] Deploy on Vercel from the repo (Next.js framework preset selected; production deployment succeeded and live page verified on 25 November 2026)
**Checklist:** live link opened and verified; GitHub shows the code.

## Phase 2: Multi-page skeleton
- [x] Add shared design tokens from `design.md` in `app/globals.css`; preserve existing font configuration
- [x] Build shared responsive navigation and footer across all six routes
- [x] Create page shells: Home, About Us, Programmes, Timetable, Fees and Registration, and Contact Us; retain PRD topics as mapped subsections without Phase 3 content
- [x] Pass production build, desktop/mobile layout, navigation, keyboard accessibility, contrast, and reduced-motion checks
- [x] Push to the existing `main` branch and verify the deployed routes
**Acceptance criteria:** all six routes load and connect through consistent navigation; the shared footer appears on every route; navigation works by keyboard and on mobile; no page overflow at 360px; fonts and tokens follow `design.md`; production build and accessibility checks pass; deployed routes are verified.
**Phase 2 prerequisite (complete):** approved fee guidance is synchronized across project documentation: JAMB Preparation ₦15,000 monthly, WAEC Preparation ₦30,000 monthly, and Post-UTME Preparation ₦12,000 monthly. The user approved starting Phase 3.

## Phase 3: Content, one section at a time (push after each)
- [x] Home
- [x] About and How it works
- [x] Classes with fees (PRD 6.1) and subjects (6.3)
- [x] Timetable (6.2)
- [x] Teachers (6.4)
- [x] Past results note, FAQ, Location, footer (production-build checked, pushed, and production-verified)
**Checklist:** every fact matches PRD section 6; JAMB exclusions respected; no invented facts; no fee disclaimers.

## Phase 4: Register button and enquiry form
- [x] Register button opens WhatsApp with the approved prefilled message using `NEXT_PUBLIC_WHATSAPP_NUMBER` (production link and phone test confirmed by user)
- [ ] Enquiry form (explicitly deferred by user; do not build until requested)
**Checklist:** Register button opens WhatsApp correctly on a phone; the enquiry form remains a later addition.

## Phase 5: Imagery (deferred until the core website is built)
Revisit this phase with the user before choosing or adding imagery, as required by `design.md`.
- [ ] If approved, define the image approach and prompt plan using Deep Purple, Lavender, White and sparing Gold; save prompts in `image-prompts.md`
- [ ] If approved, create or source the planned assets and keep file sizes small
- [ ] Add approved images with alt text; push and confirm live
**Checklist:** imagery follows `design.md`, does not imply fictional students or tutors are real, and the page still loads fast.

## Phase 6: Chatbot (Botpress)
- [x] Write `chatbot-faq.md` from PRD section 8 using only documented facts
- [x] Create a Botpress bot; add `chatbot-faq.md` as a Knowledge Base source and set up the Autonomous Node instructions from PRD section 8, including the NEVER RULES
- [x] Embed Botpress Webchat on the site; push, confirm live
- [ ] Plan 5 test questions first. One must be a refusal ("Will my child get 300 in JAMB?"). One must be a complaint or special-needs question. Screenshot all answers.
**Checklist:** answers the 8 questions; refuses score promises; hands over complaints and special needs.

## Phase 7: Testing (before anyone else sees it)
- [ ] Self-test 1: every section, every button, on phone and laptop
- [ ] Fix problems one at a time; push after each
- [ ] Self-test 2: repeat from the top
- [ ] Teammates test and are told to be harsh; collect tiny details; fix
**Checklist:** every item in PRD "Definition of done" is ticked.

## Phase 8: Hand-in and demo prep
- [ ] Final live link confirmed on a phone
- [ ] Client agreement and handover report (Module 10) done with a group member playing the owner; agree a price; swap roles
- [ ] Hand-in items ready: approved client brief, live link, images and prompts, chatbot FAQ and instructions, chatbot test screenshots
- [ ] Rehearse the demo
**Checklist:** everything ready before Sunday night.

## Phase 9: Extras (only if all of the above is done and live)
One at a time, push after each:
- [ ] n8n automation (use an n8n.io template and modify it)
- [ ] Exam countdown strip (needs real dates)
- [ ] SEO titles and descriptions, sticky WhatsApp button
- [ ] FAQ search
