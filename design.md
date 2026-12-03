# design.md: BrightPath Tutorials design guide

> Use this guide for visual decisions so every page feels like part of the same brand.

## Brand identity
**Brand:** BrightPath Tutorials

**Personality:** modern, premium, professional, welcoming, and trustworthy. The site should feel polished and distinctive—not like a generic school website.

## Colour palette
Deep purple and lavender are the primary brand colours, consistent with the Botpress chatbot and supplied classroom images. Use white for supporting surfaces and reserve gold for small, deliberate accents.

| Name | Hex | Use |
|---|---|---|
| Deep Purple | `oklch(0.3 0.14 300)` | Brand colour for headings, body text, navigation, and primary buttons |
| Lilac Paper | `oklch(0.96 0.02 305)` | Soft section and card surfaces; pair with Deep Purple text |
| White | `oklch(1 0 0)` | Main page and card background; pair with Deep Purple text |
| Soft Lavender | `oklch(0.87 0.045 300)` | Subtle borders and dividers only; not text or the sole indicator of state/focus |
| Gold | `oklch(0.48 0.1 72)` | Sparing accent for a small highlight or icon; avoid using it for homepage eyebrows and number chips |

Keep text Deep Purple on White or Lilac Paper. Gold is only for small labels and icons. Soft Lavender is decorative and must not be the only way to communicate meaning or focus.

Offer both light and dark themes. Use the same purple/lavender identity in both, with readable contrast and saved user preference.

## Typography
Use Inter consistently across the site for headings, body text, navigation, buttons, and the footer logo:

- **Headings and interface:** Inter, with headings at semibold or bold weights. Keep a system sans-serif fallback if the font service is unavailable.

Do not use a generic serif stack or introduce another display or script font.

### Type scale
Mobile-first sizes; scale headings up on wider screens while keeping the hierarchy consistent:

- H1: 32px mobile, up to 48px desktop
- H2: 26px mobile, up to 36px desktop
- H3: 20px mobile, up to 24px desktop
- Body: 16–18px with 1.5–1.6 line height
- Small text: 14px minimum

Keep paragraphs comfortably readable, with line lengths around 70 characters or fewer.

## Logo concept
Use the agreed concept: an open book with a rising sun emerging from it and an upward path integrated into the symbol. It should communicate learning, growth, direction, and achievement. Keep the mark simple and recognisable at small sizes, suitable for the website header, footer, and other brand materials. It should remain legible in a single-colour Deep Purple version; a small Gold sun detail may be used sparingly.

## Layout, surfaces, and controls
- Design mobile-first at 360px wide; interactive targets should be at least 44px tall/wide.
- Use a spacing scale of 8, 16, 24, 40, and 64px. Prefer flexible layouts and vary section composition rather than repeating identical card grids.
- Use restrained 10px corners for cards and buttons. Keep shadows minimal; use a subtle 1px Soft Blue border where appropriate.
- Primary buttons use a Deep Purple background with White text. Secondary buttons use a White background with Deep Purple text. Keep labels direct and clear, such as “Register”, “Chat with us”, and “Get directions”.
- Keep body text Deep Purple on White or Lilac Paper surfaces. Use Gold only where its contrast remains clear; do not use Soft Lavender as text.

## Signature layout
Present the timetable like a printed exam timetable: an orderly, easy-to-scan grid with clear day and programme labels. Use Deep Purple, Lilac Paper, and White for its structure.

## Homepage hero
Use the supplied classroom photo in the homepage hero. Animate a gentle 6% image zoom over 20 seconds, looping smoothly; keep the headline and main action readable. As visitors scroll, reveal sections and cards with a short, subtle rise and fade. Other class photos may have subtle hover motion. Disable non-essential motion for reduced-motion preferences. Avoid busy or constant decorative movement.

## Imagery
Use the user-supplied classroom images already saved in `public/images`. They are AI-generated photo-style images, not verified photographs of actual BrightPath students or staff. Do not present AI images as real students, staff, or results.

## Motion and accessibility
Keep the visual experience calm. Animate photos subtly and respect reduced-motion preferences by disabling non-essential motion. Maintain readable type, visible keyboard focus, sufficient contrast, and clear labels across screen sizes.

## Writing tone
Use simple words, active voice, and sentence case. Be welcoming and professional without hype. Never promise exam scores, grades, or results, and never invent client facts.
