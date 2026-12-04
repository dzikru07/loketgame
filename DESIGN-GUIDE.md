# LoketGame Gameverse — Design Guide v4.1

## Design direction

**Immersive Game Portal / Cinematic Universe Interface.** The goal is to make the visitor feel as though they entered a game discovery environment, while keeping game information and top-up actions understandable.

## Theme system

The portal supports both Dark and Light modes. The theme control is in the desktop header and remains available on mobile. The selection is saved to LocalStorage as `loketgame_theme_v4`.

- Dark mode: Deep Space / Night Navy with electric blue, cyan, and luminous gold.
- Light mode: cool white and pale blue surfaces, navy text, clear blue controls, and deeper gold for readable accents.
- Cinematic artwork sections remain dark-overlay scenes in both modes so game imagery retains depth and contrast.
- Forms, content cards, admin panels, order tables, footer, and navigation adapt to the selected theme.

## Layout

- Main content maximum width: 1,840 px, with fluid side margins.
- Full-bleed cinematic world background on the home hero.
- Hero artwork occupies the full scene; copy and world identity sit in layered glass panels.
- A visible world selector lets visitors change the featured game environment.
- Four-column desktop catalogue, adapting to three, two, and one/two columns at narrower widths.
- Separate game profile, guide, and download pages create a browsable information architecture.
- Sticky top-up summary is used on desktop game profile pages; it returns to normal flow on mobile.

## Brand palette

| Token | Hex | Use |
|---|---|---|
| Deep Space | `#060B17` | Main background |
| Night Navy | `#0A1426` | Section and panel background |
| Electric Blue | `#1675FF` | Interactive / portal color |
| Neon Cyan | `#28D9F4` | Highlights and navigation cues |
| Gaming Gold | `#FFD54C` | Key CTA, selected price, important accent |
| Text | `#F5F8FF` | Primary text |
| Muted | `#A3B1C8` | Secondary text |

Game cards and profile pages use each game's own accent color for local identity. Gold remains reserved for primary actions and price emphasis.

### Light mode palette

| Token | Hex | Use |
|---|---|---|
| Light Canvas | `#EDF3FB` | Main page background |
| Soft White | `#FFFFFF` | Cards and content surfaces |
| Pale Blue | `#E8F0FA` | Secondary panels and input backgrounds |
| Navy Text | `#14243A` | Primary text |
| Slate Text | `#53657D` | Secondary text |
| Clear Blue | `#145EE5` | Interactive controls |
| Deep Gold | `#B77908` | Readable accent text and selected states |

The game artwork and cinematic overlays remain dark in both themes, so the brand keeps its game-world atmosphere while ordinary reading and transaction areas become comfortable in Light mode.

## Typography

- Barlow Condensed: display headings, game titles, section labels.
- Space Grotesk: optional geometric brand alternative.
- DM Sans: body text, controls, and longer descriptions.

## Logo system

The simplified mark uses an LG monogram in a shield silhouette with a minimal controller cue. The wordmark is HTML/CSS text so spelling remains crisp at every size. Keep the clear space around the emblem and avoid stretching the image.

Files:
- `public/brand/loketgame-mark.png`
- `public/brand/icon.png`

## Motion

- Slow background drift and fade-in on world changes.
- Floating emblem treatment in hero feature panel.
- World cards and store controls have short hover transitions.
- Respects `prefers-reduced-motion` to reduce or disable animations.

## UX principles

- Game art attracts; labels and prices explain.
- A visitor can reach the game directory or top-up terminal immediately.
- Game overview, beginner guide, and download destinations are distinct pages.
- Store links are search listings rather than hard-coded app binaries. Visitors should verify the publisher before installing.
- No fake rating, customer count, or review is displayed.
- Demo states and sample prices are explicitly identified.
