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
- **Current work:** Core website features are implemented, including the Phase 4 enquiry form. This update fixes the mobile Register bar, adds FAQ search, and synchronizes the local Botpress FAQ with the live form. The updated FAQ still needs to be uploaded to Botpress.
- **Done:** Phases 0–7 are marked complete, with Phases 6–8 based partly on the user's earlier checks. This audit independently verified the main routes, required-field feedback, a Contact FAQ accordion, and one correct Botpress fee answer. It also found and is correcting the mobile Register overlap.
- **Still to confirm:** Hand-in files and demo rehearsal are checked per the user's tracker edits, but the brief/handover evidence is not in this repository. The exam countdown is deferred until the exam dates are confirmed from a consistent official source. The n8n automation is excluded from the current work at the user's request.
- **Last tool used:** Codex
- **Last code push to GitHub:** Commit `5a7cabe` (`Remove class level from enquiry form`) on `main`; the live site was verified at `https://brightpath-tutorials.vercel.app`.
- **Live link:** `https://brightpath-tutorials.vercel.app`. The user confirmed phone testing; this workspace update has not been pushed or deployed.
- **Notes for the next tool:** Keep using Botpress; do not configure Chatbase. The local FAQ source is `chatbot-faq.md`; after uploading its corrected version, retest registration, the score-promise refusal, and a complaint/special-needs handoff. The user's enquiry flow is a WhatsApp draft; the visitor must send it in WhatsApp for the centre to receive the enquiry. No class-level field is used. The website has no FAQ backend or n8n implementation in this repo. Do not add an exam countdown until the relevant exam dates are confirmed. All five images are in `public/images`; this audit confirmed each is under 200 KB.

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
- [x] Build enquiry form with student/parent name, phone number and programme; validate required fields and open WhatsApp with the answers in a draft message (class level removed per user instruction; no backend)
**Checklist:** Register button and enquiry form are present; required-field errors were tested. Live submission was not sent during this audit.

## Phase 5: Imagery (DONE)
- [x] Save the user-provided Home hero prompt in `image-prompts.md`
- [x] Optimize the Home hero image under 250 KB and add it with alt text and the approved overlay/slow zoom behavior
- [x] Add the WAEC, JAMB CBT, Post-UTME and About images as WebP files under 200 KB, with tutorial-class alt text and matching 4:3 presentation
- [x] Add prompt descriptions for all images in `image-prompts.md`; disclose that the four latest descriptions are reconstructed from supplied images
- [x] Pass the production build and push the image implementation to GitHub
- [x] Confirm the latest deployment and review the four image placements on a phone (user confirmed the site works well)
**Checklist:** images are optimized, correctly placed, and confirmed working on a phone.

## Phase 6: Chatbot (Botpress)
- [x] Write `chatbot-faq.md` from PRD section 8 using only documented facts
- [x] Create a Botpress bot; add `chatbot-faq.md` as a Knowledge Base source and set up the Autonomous Node instructions from PRD section 8, including the NEVER RULES
- [x] Embed Botpress Webchat on the site; push, confirm live
- [x] Save screenshots of the planned chatbot test answers, including a score-promise refusal and a complaint or special-needs handoff (user confirmed Phase 6 checks complete on 3 December 2026)
- [ ] Upload the corrected `chatbot-faq.md` to Botpress and verify it is indexed
**Checklist:** answers the 8 questions; refuses score promises; hands over complaints and special needs. User confirmed the checks are complete.

## Phase 7: Testing (before anyone else sees it)
- [x] Self-test 1: every section, every button, on phone and laptop (user confirmed Phase 7 complete on 3 December 2026)
- [x] Fix problems one at a time; push after each (user confirmed Phase 7 complete on 3 December 2026)
- [x] Self-test 2: repeat from the top (user confirmed Phase 7 complete on 3 December 2026)
- [x] Teammates test and are told to be harsh; collect tiny details; fix (user confirmed Phase 7 complete on 3 December 2026)
**Checklist:** every item in PRD "Definition of done" is ticked, per the user's confirmation on 3 December 2026.

## Phase 8: Hand-in and demo prep
- [x] Final live link confirmed on a phone (user confirmed the latest site works on a phone)
- [x] Client agreement and handover report (Module 10) done with a group member playing the owner; agree a price; swap roles
- [x] Hand-in items ready: approved client brief, live link, images and prompts, chatbot FAQ and instructions, chatbot test screenshots
- [x] Rehearse the demo
**Checklist:** everything ready before Sunday night.

## Phase 9: Extras (only if all of the above is done and live)
One at a time, push after each:
- [ ] n8n automation (excluded from this update at the user's request)
- [ ] Exam countdown strip (waiting for confirmed exam dates; current official JAMB date references conflict and a 2027 WAEC timetable was not found)
- [x] SEO titles and descriptions, mobile Register bar (bar is being changed to reserve its own screen space and avoid covering page content)
- [x] Searchable FAQ questions on the Contact page
