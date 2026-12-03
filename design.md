# design.md: BrightPath Tutorials design guide

> Use this guide for visual decisions so every page feels like part of the same brand.

## Brand identity
**Brand:** BrightPath Tutorials

**Personality:** modern, premium, professional, welcoming, and trustworthy. The site should feel polished and distinctive—not like a generic school website.

## Colour palette
Use a dark purple base throughout the site, with lavender as the only accent. Do not use white, gold, blue, or other colors in the interface.

| Name | Hex | Use |
|---|---|---|
| Page background | `#140B24` | Site background |
| Card surface | `#1E1433` | Cards, panels, header, and footer |
| Border | `#3A2A5C` | 1px card and section outlines |
| Headings | `#E8E0FA` | Headings and prominent text |
| Body text | `#A89BC4` | Paragraphs, navigation, and supporting text |
| Lavender accent | `#C9B8F5` | Buttons, number badges, and small uppercase labels |
| Button text | `#2A1B4D` | Text on lavender buttons and badges |

Use the dark theme throughout. Keep body and heading text readable against the page and card surfaces. Use lavender only for buttons, number badges, and small uppercase labels.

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
Use the agreed concept: an open book with a rising sun emerging from it and an upward path integrated into the symbol. It should communicate learning, growth, direction, and achievement. Keep the mark simple and recognisable at small sizes, suitable for the website header, footer, and other brand materials. Use the specified lavender accent for the sun detail.

## Layout, surfaces, and controls
- Design mobile-first at 360px wide; interactive targets should be at least 44px tall/wide.
- Use a spacing scale of 8, 16, 24, 40, and 64px. Prefer flexible layouts and vary section composition rather than repeating identical card grids.
- Use rounded corners and 1px borders in the specified dark palette. Primary buttons use lavender with dark purple text. Keep labels direct and clear, such as “Register”, “Chat with us”, and “Get directions”.
- Keep body text `#A89BC4` on the page and card surfaces.

## Signature layout
Present the timetable like a printed exam timetable: an orderly, easy-to-scan grid with clear day and programme labels using the dark palette.

## Homepage hero
Use the supplied classroom photo in the homepage hero. Animate a gentle 6% image zoom over 20 seconds, looping smoothly; keep the headline and main action readable. As visitors scroll, reveal sections and cards with a short, subtle rise and fade. Other class photos may have subtle hover motion. Disable non-essential motion for reduced-motion preferences. Avoid busy or constant decorative movement.

## Imagery
Use the user-supplied classroom images already saved in `public/images`. They are AI-generated photo-style images, not verified photographs of actual BrightPath students or staff. Do not present AI images as real students, staff, or results.

## Motion and accessibility
Keep the visual experience calm. Animate photos subtly and respect reduced-motion preferences by disabling non-essential motion. Maintain readable type, visible keyboard focus, sufficient contrast, and clear labels across screen sizes.

## Writing tone
Use simple words, active voice, and sentence case. Be welcoming and professional without hype. Never promise exam scores, grades, or results, and never invent client facts.
