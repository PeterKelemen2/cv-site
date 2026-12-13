---
name: petidev
description: A workshop shadow board where each self-made tool hangs inside its painted outline
colors:
  board: "#c7dccf"
  board-deep: "#b4cdbe"
  ink: "#14261d"
  ink-soft: "#3c5447"
  plate: "#ffffff"
  plate-rule: "#dfe7e2"
  tag: "#ff5a1f"
  tag-deep: "#e9480f"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "min(4.25rem, 5.3vw)"
    fontWeight: 850
    lineHeight: 0.92
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3rem)"
    fontWeight: 850
    lineHeight: 0.92
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.8vw, 2.125rem)"
    fontWeight: 850
    lineHeight: 0.92
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 125"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.375
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "0.06em"
rounded:
  none: "0px"
  frame: "3px"
  outline: "7px"
  peg: "6px"
  full: "9999px"
spacing:
  plate-inset: "24px"
  gutter: "20px"
  gutter-md: "40px"
  card-gap: "96px"
  card-gap-md: "128px"
  section-gap: "112px"
  section-gap-md: "144px"
components:
  email-tag:
    backgroundColor: "{colors.tag}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 20px 12px 36px"
  email-tag-hover:
    backgroundColor: "{colors.tag-deep}"
    textColor: "{colors.ink}"
  plate-button:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  plate-button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.plate}"
  label-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px"
  tech-chip:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "6px 10px"
  tech-chip-hover:
    backgroundColor: "{colors.board}"
    textColor: "{colors.ink}"
  tech-chip-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.plate}"
  nav-link:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
  nav-link-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.plate}"
  outline-slot:
    textColor: "{colors.ink}"
    rounded: "{rounded.outline}"
    padding: "9px"
---

# Design System: petidev

## Overview

**Creative North Star: "The Shadow Board"**

The page is a workshop shadow board. A machine-green pegboard is the ground of the whole page, and every project is a tool that hangs on it inside its own painted outline. Black-green stencil ink draws the outlines, the numbers and the wide display capitals. Reading text never sits on the board: it sits on flat white label plates that are screwed above it. One safety-orange hang tag carries the email action, and nothing else on the page is orange.

The board is still. Only the project replicas move, and the one physical gesture is a lift: a hung tool comes 7 px off its pegs in 160 ms when it is hovered or focused, and its outline shows behind it. Density is calm and workshop-plain: big stencil names, square white plates, generous gaps between tools.

The system rejects the dark, gradient-glow developer portfolio and the centred headline over a grid of rounded glass cards. The owner does not want a dark site or a flashy one.

**Key Characteristics:**
- Pegboard ground: one 2.25 px hole every 24 px, in ink at 17% opacity, across the whole page.
- Wide stencil capitals (Archivo at width 125, weight 850, uppercase) for names, headings and tool numbers.
- Square white label plates under every piece of reading text.
- One accent, safety orange, used only on the email tag.
- Painted 3 px ink outlines with two pegs for hung tools; 3 px ink rules for rails and card headers.
- Still board, moving replicas, one 160 ms lift.

## Colors

A cool machine-green and black-green pair with paper white, and a single loud safety orange held back for one action.

### Primary
- **Safety Orange** (tag): the fill of the email hang tag, in the navbar, the hero and the contact section. It is the only chromatic accent on the page.
- **Deep Safety Orange** (tag-deep): the email tag's hover fill.

### Neutral
- **Machine Green** (board): the pegboard ground of the page and the navbar, the punched hole in the tag, and the hover fill of a tech chip. Skill items sit on it at 55% over a white plate.
- **Shadowed Green** (board-deep): the inside of an empty outline slot on the hero board and the scrollbar track.
- **Stencil Ink** (ink): all text, outlines, rails, card header rules, pegs, cords, focus rings, the inverted hover fill of plate buttons and nav links, and the text selection.
- **Faded Ink** (ink-soft): secondary text on plates (location, footer, tech line, "role in project"), the big project numbers on card headers, and the scrollbar thumb.
- **Plate White** (plate): every label plate, plate button and chip.
- **Plate Rule** (plate-rule): 1 px dividers inside a plate.

### Named Rules
**The One Tag Rule.** Safety orange marks the email action and nothing else. A second orange element on any surface breaks the system.

**The Colour Stays On The Board Rule.** The page has no colour gradients, tints or glows. Green, ink, white and the one orange are the whole palette; the board and its holes carry all the colour.

**The Replica Exception.** The project UI replicas inside their window frames keep each project's own dark UI colours (the frame is #0e1013 with a #1a1d22 title bar and #3a3f47 dots). They are content, not page tokens; never use those colours outside a mock frame.

## Typography

**Display Font:** Archivo variable (weight 100–900, width 62–125), self-hosted, with system-ui and sans-serif fallback
**Body Font:** Archivo at its normal width
**Label/Mono Font:** Archivo for labels; a system monospace stack is declared but not used on the page

**Character:** One family on two axes. Stretched to width 125 at weight 850 it reads as stencilled paint on a board; at normal width it is a plain grotesque that is easy to read on a plate.

### Hierarchy
- **Display** (850, width 125, min(4.25rem, 5.3vw) from lg up and min(5.5rem, 14vw) below, 0.92, uppercase): the name in the hero, one word per line.
- **Headline** (850, width 125, clamp(2.25rem, 4.6vw, 3rem), 0.92, uppercase): section headings, stencilled straight onto the board.
- **Title** (850, width 125, clamp(1.5rem, 2.8vw, 2.125rem), 0.92, uppercase): project names on card headers and the smaller-projects heading. The project number beside it is the same stencil at clamp(2.25rem, 4vw, 2.875rem) in faded ink.
- **Body** (400, 1.0625rem, 1.625): intro and description plates, capped at about 60–68ch.
- **Body small** (400, 0.9375rem, 1.375): highlight lists on project plates.
- **Label** (800, 0.8rem, 0.06em tracking, uppercase): the field names inside a plate ("Highlights", "Built with") and the tech line on a smaller-project tag.
- **Small stencil** (850, width 125, 0.8–0.95rem): tool names under hero thumbnails, the skills group names, the wordmark.
- Plate-borne short lines (role, tagline, rail names, buttons) are 600–750 weight at 0.875–1.125rem.

### Named Rules
**The Stencil Is Paint Rule.** Wide stencil caps are painted on the board or on a plate as a name or number. They are never used for sentences.

**The Plate Holds The Reading Rule.** Any text longer than a name sits on a white plate. Nothing is read off the pegboard texture.

## Layout

Content sits in a centred 1120 px column with 20 px side gutters (40 px from md up). The navbar is a 64 px sticky bar on the board with a 3 px ink bottom rule and its own 1344 px column.

The hero is a two-column board from lg up (0.9fr text, 1.1fr tools, 56 px column gap): the stencilled name, a role plate, then the GitHub, LinkedIn and CV plates on one row and on the row under it the "See projects" button with the email tag hanging from it (the tag's peg sits on the button's right edge), then the intro plate on the left (the actions come before the intro so they show on a laptop screen); on the right a 2 x 2 board of hung tool thumbnails (16:10, numbered 01–04) and a rail of the smaller projects under it. Below lg the text comes first and the tools follow, still two to a row.

Project cards follow at 96 px apart (128 px from md up); sections are 112 px apart (144 px from md up). Each card has a header rule (3 px ink) with number, name and tagline plate on the left, and on the right the stat (a stencil figure over a label plate, mirroring the name and tagline) and the GitHub plate. The description plate follows across the full width, then a three-column grid from md up: the replica spans two columns and the highlights plate takes one, and the sides swap on alternate cards. The tech panel runs under both columns. The smaller projects hang from a 3 px rail in a two-column grid from md up, right under their heading.

Plates use a 24 px inset (40 px for the contact plate from md up). The contact plate holds the text, the email tag on its own row, the CV, GitHub and LinkedIn plates on the row under it, and the footer as its last line in faded ink under a plate rule. Breakpoints are Tailwind's sm 640 px, md 768 px and lg 1024 px.

## Elevation & Depth

Depth is physical and shallow: plates sit just above the board, and a tool lifts when you reach for it. Shadows are always tinted with ink, never neutral black, and never coloured glow.

### Shadow Vocabulary
- **Plate** (`box-shadow: 0 1px 1px rgb(20 38 29 / 0.16), 0 6px 14px -8px rgb(20 38 29 / 0.32)`): every white label plate at rest.
- **Lifted** (`box-shadow: 0 2px 3px rgb(20 38 29 / 0.18), 0 18px 32px -14px rgb(20 38 29 / 0.45)`): a hero tool lifted off its pegs on hover or focus.
- **Tag** (`filter: drop-shadow(0 1px 1px rgb(20 38 29 / 0.18)) drop-shadow(0 5px 6px rgb(20 38 29 / 0.16))`): the clipped email tag; on hover it deepens to 2px/2px and 12px/12px at 0.2 and 0.22.

### Named Rules
**The One Lift Rule.** The board is still. The only depth change is a 160 ms lift (tool up 7 px, tag up 2 px) on hover or focus, and it stops under reduced motion.

## Shapes

Plates, buttons, chips and tags are square-cornered: they are cut card stock, not rounded UI. The rounded forms belong to painted and physical things: the outline slot is a 3 px ink stroke at 7 px radius with two 9 x 17 px pegs (6 px top radius) above it, the mock window frame has 3 px corners, and holes and pegs are circles. Outlines on plate buttons and chips are 2 px inset ink strokes. The email tag is a chamfered clip-path (0.7rem corners cut off the hole end) with a punched hole drawn in board green and ink, and a 2 px cord to a round peg. Rails and card header rules are 3 px solid ink lines; smaller-project tags hang from them on 2 px cords through a punched 0.6rem hole.

## Components

### Buttons
- **Email tag (primary):** safety orange, ink text at 750 weight, Lucide mail icon, chamfered hole end with a punched hole and a cord to a peg. It needs at least 32 px left padding and about 1.25rem free to its left for the cord. Hover: deep orange fill, 2 px rise, deeper drop shadow, in 160 ms on the expo-out curve.
- **Plate button (secondary):** white with a 2 px inset ink outline, ink text at 650 weight, an icon and a label (GitHub). Hover inverts it to ink with white text in 160 ms.
- **Soft plate button (tertiary):** a plate button in faded ink with a lighter 2 px outline (faded ink at 65% over white, 3.3:1 on white), a short label and an arrow ("See projects"). Hover fills it with ink and white text in 160 ms, like the other plate buttons; the outline stays and reads 4.7:1 against the ink. In the hero the email tag hangs from it.
- **Focus:** every focusable element gets a 3 px solid ink outline at 3 px offset.

### Chips
- **Tech chip:** white, 2 px inset ink outline, 600 weight, a 20 px tile with the technology's logo filtered to ink (a logo drawn as white marks on a coloured square, such as .NET, is greyed instead, so its marks stay white on an ink square). Hover fills it with machine green; pressed (`aria-pressed`) inverts it to ink with white text and opens the tech panel under the card, which slides 28 px sideways between technologies in 220 ms.
- **Skill item:** an unbordered 600-weight label on board green at 55% inside the skills plate.

### Cards / Containers
- **Corner Style:** square (0 px).
- **Background:** plate white.
- **Shadow Strategy:** the Plate shadow, nothing else.
- **Border:** none; internal dividers are 1 px plate rule.
- **Internal Padding:** 24 px; 40 px for the contact plate from md up.

### Navigation
A sticky 64 px bar in machine green with a 3 px ink bottom rule. The wordmark is small stencil on a white plate at the left; section links are small white plates (600 weight, 0.95rem) that invert to ink on hover and are hidden below md; a compact email tag sits on the right.

### Outline Slot (signature)
The painted outline a tool hangs in: a 3 px ink stroke, 7 px radius, 9 px inset, with two pegs above it at 26% from each side. On the hero board the slot is filled with shadowed green and holds a still poster frame of the project's replica; hovering or focusing the tool lifts the screen 7 px with the Lifted shadow and plays the replica's loop. On project cards the slot frames the full-size replica.

### Hang Tag (smaller projects)
A white plate hanging from the rail on a 2 px cord through a punched hole: name at 800 weight with an up-right arrow, one or two sentences, and the tech line as a label in faded ink. Hover underlines the name and nudges the arrow 2 px up and right.

## Do's and Don'ts

### Do:
- **Do** put every piece of reading text on a white plate with the Plate shadow.
- **Do** use the wide stencil (width 125, weight 850, uppercase, 0.92 line height) for names, headings and numbers, and pad tool numbers to two digits (01–04).
- **Do** keep safety orange on the email tag only.
- **Do** draw outlines, rails and header rules in solid ink at 3 px, and button and chip outlines at 2 px inset.
- **Do** keep motion to the 160 ms expo-out lift and the replicas' own loops, and stop both under `prefers-reduced-motion`.
- **Do** keep the project replicas' own dark colours inside their window frames.

### Don't:
- **Don't** set text directly on the pegboard texture, except stencil names and headings.
- **Don't** use colour gradients, glows, or a dark page theme; radial gradients appear only to draw holes, pegs and cords.
- **Don't** use rounded glass or blurred cards; plates are square and opaque.
- **Don't** add a second accent colour or a second orange element.
- **Don't** animate the board itself (no parallax, scroll reveals or ambient motion).
