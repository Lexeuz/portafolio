---
name: Alexander Eraso Adarme
description: A sysadmin's desk on graph paper; every object opens a real project.
colors:
  paper: "#fbfbfa"
  grid: "#e9ecef"
  surface: "#ffffff"
  ink: "#1f2328"
  ink-2: "#4a525b"
  ink-3: "#6b737c"
  line: "#dfe3e7"
  orange: "#ff6a1a"
  orange-ink: "#c44a08"
  brass: "#e8c77a"
  ok: "#1a7f4b"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(48px, 6.6vw, 92px)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  display-strong:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(48px, 6.6vw, 92px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(36px, 4.6vw, 64px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(19px, 1.8vw, 24px)"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body-large:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.5vw, 20px)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  control:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.2
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 800
    lineHeight: 1.35
    letterSpacing: "0.12em"
rounded:
  thumb: "8px"
  photo: "10px"
  shot: "12px"
  menu: "16px"
  badge: "18px"
  sheet: "22px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "28px"
  xl: "40px"
  cell: "36px"
  page: "clamp(20px, 5vw, 72px)"
  section: "clamp(72px, 10vw, 140px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  chip-filter:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  chip-filter-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  nav-link:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  nav-link-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  link-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "11px 18px"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    width: "min(960px, calc(100vw - 24px))"
---

# Design System: Alexander Eraso Adarme

## Overview

**Creative North Star: "The Sysadmin's Desk on Graph Paper"**

The page is a sheet of engineering paper: an off-white ground ruled by a fine 36px grid, with graphite ink drawn on top and a single orange that marks what is alive (the badge strap, the logo dot, the unvisited pin, the current week). Everything else is flat line-and-fill illustration and plain type. Physical objects (the access badge, the desk and its props, the project sheet) are the only things that lift off the paper; content itself sits directly on the grid without boxes.

Density is low and the rhythm is generous: large section gaps, long measures capped in `ch`, and type that does the hierarchy work through a light/extra-bold contrast within one family. Controls are rounded pills drawn with inset hairlines rather than borders, so they feel stamped onto the paper. Motion uses one long-tail ease-out and settles quickly; every animation is switched off under reduced motion.

The world refuses the dark terminal dev-portfolio and the photo-plus-card-grid template. Projects are opened from objects and rows, never from a grid of tiles.

**Key Characteristics:**
- Graph-paper ground (paper + 36px grid lines) on every page surface, including the intro.
- Graphite ink as the working dark: text, primary buttons, active states, the badge back, the current week.
- One orange, used as a signal, never as a fill for large areas.
- Manrope only; light 300 against extra-bold 800 for display, 700 for controls.
- Pill controls with inset 1px hairlines; no outer borders.
- Flat SVG illustration with ink strokes (2px, 5px for heavy members) and flat fills.

## Colors

A near-monochrome graphite-on-paper palette with one hot orange signal and one brass accent reserved for the badge chip.

### Primary
- **Strap Orange** (#ff6a1a): the signal color. Lanyard strap, logo dot, unvisited desk pins, focus ring, current-week dot, exam-week outline, link underlines, list bullets in project sheets, the badge-back heading on ink. Never a background for text blocks.
- **Burnt Orange Ink** (#c44a08): orange as readable text on light ground (the "now" date, email hover). Use it whenever orange must carry words on paper or white.

### Secondary
- **Badge Brass** (#e8c77a): the access-badge chip only, rendered as a light-to-deep brass gradient. Not used elsewhere.

### Tertiary
- **Granted Green** (#1a7f4b): status only. The badge "granted" foot and the completed-week checkmark.

### Neutral
- **Graph Paper** (#fbfbfa): page and sheet ground.
- **Grid Rule** (#e9ecef): the 36px grid lines on the ground; 12px grid in illustrated thumbnails.
- **Sheet White** (#ffffff): raised controls (ghost buttons, filters, language switch, link pills, close button) and the badge face.
- **Graphite Ink** (#1f2328): primary text, primary buttons, active controls, illustration strokes, dark objects (badge back, monitor, current week).
- **Slate** (#4a525b): secondary text: lead paragraphs, nav links at rest, filter labels.
- **Pencil Gray** (#6b737c): tertiary text: meta, captions, labels, footer.
- **Hairline** (#dfe3e7): dividers, inset control outlines, row separators, calendar cell borders.

### Named Rules
**The One Signal Rule.** Orange marks state or life (strap, dot, pin, now, focus). If a surface would be orange for decoration, it is ink instead.

**The Orange Has Two Inks Rule.** Strap Orange for marks, fills and lines; Burnt Orange Ink whenever orange carries text on a light ground.

## Typography

**Display Font:** Manrope (with system-ui, sans-serif), self-hosted variable 200–800
**Body Font:** Manrope (with system-ui, sans-serif)

**Character:** One geometric-humanist family carrying everything; contrast comes from weight extremes, a light first line set against an extra-bold second line, not from a second face. Numerals are tabular throughout.

### Hierarchy
- **Display** (300 paired with 800, clamp(48px, 6.6vw, 92px), 1.05, -0.025em): hero greeting only. First line light, the name extra-bold on its own line. Mobile: clamp(40px, 11vw, 60px).
- **Headline** (800, clamp(36px, 4.6vw, 64px), 1.05, -0.025em): section titles. The closing contact title runs larger (clamp(52px, 7.4vw, 96px), -0.04em).
- **Title** (800, clamp(19px, 1.8vw, 24px), 1.2, -0.015em): project row names, sub-headings (24px), sheet titles at clamp(28px, 3.6vw, 44px).
- **Body** (400, 17px, 1.6; 16px under 560px): running text, measures capped at 54–62ch. Lead and about text step up to clamp(17px, 1.5vw, 20px) and clamp(18px, 1.6vw, 22px).
- **Control** (700, 15–16px): buttons and pills. Nav links are 500 at 15px.
- **Label** (800, 12.5–13px, 0.12em, uppercase): definition terms in data lists (education, experience, sheet facts) and the printed text of the access badge. Labels name the data beneath them; they never sit above a headline.

### Named Rules
**The Weight Contrast Rule.** Hierarchy is 300 against 800 in one family. Do not add a second display face or a mid-weight display.

**The Tabular Rule.** Body sets `font-variant-numeric: tabular-nums`; dates, weeks and counts align.

## Layout

A single-column page with horizontal padding `clamp(20px, 5vw, 72px)` and section top padding `clamp(72px, 10vw, 140px)`. The hero is a two-column grid (1.15fr / 0.85fr) at full viewport height minus the nav, copy left and the hanging badge right; under 860px it stacks with the badge first. The about section uses a 12-column grid with text spanning 7 columns and a 4-up facts row (2-up under 1100px, 1-up under 560px) separated by a hairline above. The desk illustration is a 1240px-max SVG that bleeds half the page padding. The roadmap is a 7-column calendar of week cells (4 under 1100px, 2 under 560px) with an ink top rule. Project rows are a 160px thumbnail / text / arrow grid (96px thumb, arrow hidden on mobile).

Spacing steps that recur: 6px between pills, 12px between buttons, 16px, 28px between content blocks, 40px before calendars and following blocks. The nav is sticky, translucent paper with a blur, and gains a hairline bottom border once scrolled.

Breakpoints: 1100px, 860px, 560px.

## Elevation & Depth

Flat by default: content, rows, calendar cells and text sit on the paper with hairlines, not shadows. Shadows belong to physical objects and to state. The badge face, the project sheet and the mobile menu are lifted with long, soft, negative-spread graphite shadows; buttons and desk objects gain a short lift shadow on hover. Raised controls are drawn with inset 1px hairlines instead of borders.

### Shadow Vocabulary
- **Object lift** (`box-shadow: 0 1px 0 #dfe3e7, 0 24px 48px -20px rgba(31,35,40,.38), inset 0 0 0 1px #e6e9ec`): the badge face.
- **Overlay** (`box-shadow: 0 30px 80px -20px rgba(31,35,40,.45)`): the project sheet dialog, over a `rgba(31,35,40,.42)` backdrop with 3px blur.
- **Dropdown** (`box-shadow: 0 18px 40px -14px rgba(31,35,40,.35), inset 0 0 0 1px #dfe3e7`): mobile menu.
- **Hover lift** (`box-shadow: 0 10px 22px -10px rgba(31,35,40,.55)` with translateY(-2px)): primary buttons.
- **Screenshot** (`box-shadow: 0 0 0 1px #dfe3e7, 0 18px 36px -24px rgba(31,35,40,.4)`): project screenshots in the sheet.
- **Hairline ring** (`box-shadow: inset 0 0 0 1px #dfe3e7`): resting pills, thumbnails, close button; 1.5px ink on hover.

### Named Rules
**The Objects Lift Rule.** Only things that exist as objects (badge, sheet, menu, screenshots) cast shadows at rest. Content blocks never do.

## Shapes

Two shape families. Interactive controls are full pills (999px) or circles (the 44px row arrow, the 42px close button). Objects carry moderate radii scaled to their size: thumbnails 8px, the badge photo 10px, screenshots 12px, the mobile menu 16px, the badge 18px (14px on mobile), the sheet 22px. Calendar week cells are square with hairline borders, as ruled paper is. The logo is a rounded-arch A with an orange dot at its foot, drawn on a 256 grid; it appears in the nav, the intro and on the badge.

## Components

### Buttons
Confident ink pills that lift slightly when touched.
- **Shape:** full pill (999px).
- **Primary:** ink ground, white text, 700 at 16px, 14px 24px padding; may lead with an 18px stroke icon.
- **Hover / Focus:** translateY(-2px) with the hover-lift shadow over .25s on the house ease; active returns to rest. Focus ring is a 2px orange outline offset 3px.
- **Ghost:** white ground, ink text, 1.5px inset ink ring; same lift on hover with a lighter shadow.

### Chips (filters and language switch)
- **Style:** white pill with inset hairline, slate 600 text at 14px (language: 700 at 13px, 0.06em, in a white pill track).
- **State:** hover darkens text and the ring to ink; selected fills ink with white text and drops the ring. State is exposed with `aria-pressed`.

### Project Rows
The project list is ruled lines, not cards: 160px thumbnail (16:10, 8px radius, hairline ring), extra-bold title and pencil-gray summary, then a 44px circular arrow. Hover tips the thumbnail (rotate -1.5deg, scale 1.03) and fills the arrow ink while nudging it 4px right. Rows separate with a hairline.

### Navigation
Sticky bar on translucent paper (86% with saturate and 10px blur). Logo mark plus lowercase light/extra-bold wordmark at left; links as slate 500 15px pills that turn white with ink text on hover; the current section adds an inset hairline. Under 860px the links collapse to a "Menú" pill opening a white 16px-radius dropdown; the wordmark hides.

### Project Sheet (dialog)
A paper-colored native dialog, up to 960px wide, 22px radius, overlay shadow, rising in over .5s. Sticky circular close button. Body: title, pencil-gray meta, screenshots (one or two up), a 1.4fr / 1fr column split of summary with orange-dot bullets and uppercase-labelled facts, then ink and ghost pill links.

### Access Badge (signature)
A 300 x 440 white ID card hanging from a 26px orange strap with a gray clip, swinging under drag and flipping on tap (rotateY over .8s). Front: slot, logo and printed header, square portrait, extra-bold name, role, and a foot row with green "granted" and the brass chip. Back: ink face with an orange heading and the permission list (skills) in light gray. Shrinks to 184 x 254 on small screens.

### Desk Illustration (signature)
A flat SVG desk scene in ink strokes and flat fills; each object is a focusable hotspot that lifts 6px with a soft drop shadow on hover or focus and carries a pulsing orange pin until visited, after which the pin turns ink. An ink tooltip pill names the object.

### Roadmap Calendar
Week cells on a 7-column ruled grid: big extra-bold week number, pencil date, short topic. Done weeks wash to gray with a green check; the current week is solid ink with an orange dot; the exam week carries a 2px inset orange outline.

## Do's and Don'ts

### Do:
- **Do** keep the graph-paper ground (#fbfbfa with #e9ecef 1px lines every 36px) behind every surface.
- **Do** spend orange only on signals: strap, logo dot, pins, current state, focus, underlines.
- **Do** use Burnt Orange Ink (#c44a08) when orange carries text on a light ground.
- **Do** build hierarchy from Manrope 300 against 800; set controls at 700.
- **Do** draw controls as pills with inset hairline rings (`inset 0 0 0 1px #dfe3e7`), filling ink when selected.
- **Do** separate content with hairlines and whitespace; reserve shadows for objects and hover lift.
- **Do** animate with `cubic-bezier(.16,1,.3,1)` and disable all motion under `prefers-reduced-motion`.

### Don't:
- **Don't** put section content in boxed cards or tile grids; projects are rows and desk objects.
- **Don't** go dark-terminal: no black page grounds, monospace display text or neon accents.
- **Don't** use orange as a large fill or as body-text color on paper.
- **Don't** use brass outside the badge chip.
- **Don't** add a second typeface or set display type in a mid weight.
- **Don't** place uppercase tracked labels above headlines; labels only name data.
