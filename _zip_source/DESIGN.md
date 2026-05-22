---
name: Tambang dan Lautan
colors:
  surface: '#111415'
  surface-dim: '#111415'
  surface-bright: '#373a3b'
  surface-container-lowest: '#0c0f10'
  surface-container-low: '#191c1d'
  surface-container: '#1d2021'
  surface-container-high: '#282a2b'
  surface-container-highest: '#323536'
  on-surface: '#e1e3e4'
  on-surface-variant: '#c3c6d0'
  inverse-surface: '#e1e3e4'
  inverse-on-surface: '#2e3132'
  outline: '#8d9199'
  outline-variant: '#43474e'
  surface-tint: '#aac8f9'
  primary: '#aac8f9'
  on-primary: '#0d315a'
  primary-container: '#0e315a'
  on-primary-container: '#7d9ac9'
  inverse-primary: '#425f8b'
  secondary: '#ebc163'
  on-secondary: '#3f2e00'
  secondary-container: '#7e5e01'
  on-secondary-container: '#ffdc94'
  tertiary: '#ffb785'
  on-tertiary: '#502500'
  tertiary-container: '#502500'
  on-tertiary-container: '#db833f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d5e3ff'
  primary-fixed-dim: '#aac8f9'
  on-primary-fixed: '#001c3b'
  on-primary-fixed-variant: '#294772'
  secondary-fixed: '#ffdf9d'
  secondary-fixed-dim: '#ebc163'
  on-secondary-fixed: '#251a00'
  on-secondary-fixed-variant: '#5b4300'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb785'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#713700'
  background: '#111415'
  on-background: '#e1e3e4'
  surface-variant: '#323536'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  body-lg:
    fontFamily: Source Serif 4
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 32px
  body-md:
    fontFamily: Source Serif 4
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.1em
  interactive-marker:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  section-gap: 160px
  container-max: 1280px
  gutter: 32px
  margin-mobile: 20px
  margin-desktop: 64px
---

## Brand & Style

The brand personality is authoritative yet adventurous, designed to bridge the gap between industrial human endeavor and the vast mystery of the natural world. This design system targets an intellectually curious audience—educators, environmentalists, and industry stakeholders—who value nuanced storytelling and high-production interactive media.

The visual style is **Premium Narrative Modernism**. It blends the structural precision of high-end editorial design (like National Geographic) with the immersive digital techniques of glassmorphism and subtle environmental textures. The goal is to evoke a sense of "prestige exploration," using depth and light to guide the user through a vertical journey from the ocean floor to the mineral-rich earth.

## Colors

The palette is anchored in **Deep Ocean Navy (#0E315A)**, serving as the canvas for the entire experience. This creates an immediate sense of depth and immersion. 

- **Sand Gold (#E8BE60)** is utilized for structural elements, borders, and delicate accents, representing the threshold between water and land.
- **Mineral Orange (#E48A46)** functions as the primary informational color, used for data points, secondary callouts, and technical illustrations.
- **Earth Red (#C43B26)** is reserved strictly for high-impact actions (CTAs) and critical markers to ensure they pop against the cool navy background.
- All text should default to the neutral off-white for maximum legibility on dark backgrounds, with Sand Gold used for emphasized headings.

## Typography

This system uses a tiered typographic approach to separate "Fact" from "Story."

1.  **Headlines (Sora):** A geometric, modern sans-serif that feels technical and forward-looking. Use this for titles and section headers.
2.  **Body (Source Serif 4):** A professional, highly legible serif that conveys the "National Geographic" editorial authority. Use this for all narrative prose and educational descriptions.
3.  **Data/Labels (Space Grotesk):** A monospaced-leaning sans-serif for technical data, map markers, and UI labels, emphasizing the scientific nature of the content.

## Layout & Spacing

The layout follows a **Fluid Storytelling Grid**. While it adheres to a 12-column structure for consistency, content is often offset to create a sense of movement.

- **Vertical Rhythm:** Sections are separated by large gaps (160px+) to allow the user to "breathe" between different educational chapters.
- **The Zigzag Pattern:** Interactive cards should alternate between left-aligned and right-aligned configurations to mimic a trail or path through the ocean.
- **Topographical Overlays:** Backgrounds should feature subtle, non-functional topographical lines in low-opacity Sand Gold (#E8BE60 at 10% opacity) that cross the boundaries of the grid to break rigid alignment.

## Elevation & Depth

Depth is established through **Environmental Glassmorphism** rather than traditional drop shadows.

- **Surface Tiers:** UI elements (popups, cards) use a backdrop-filter (blur: 12px) with a semi-transparent navy fill (#0E315A at 70% opacity).
- **Light Source:** A subtle "top-down" light source is simulated with a 1px inner border in Sand Gold at 20% opacity on the top and left edges of glass elements.
- **Glow Effects:** Critical elements like QR codes and Earth Red CTAs should have a soft, outer radial glow of the same color (spread: 20px, opacity: 30%) to simulate a bioluminescent effect in the deep-sea setting.

## Shapes

The design system utilizes **Soft Precision** geometry. 
- Elements use a 4px (0.25rem) base radius to maintain a sophisticated, "instrumental" look. 
- Interactive Map Markers are the exception, utilizing a circular shape to represent coordinates.
- Decorative topographical lines should be smooth, organic curves to contrast against the sharp-edged text and structural boxes.

## Components

### Glassmorphism Popups
Used for "Deep Dive" information. These must have a `backdrop-filter: blur(16px)` and a 1px border using the Sand Gold color at low opacity. The header within the popup should use the `label-caps` typography style.

### Alternating Zigzag Cards
Content blocks that pair an image/video with narrative text. On desktop, these should span 10 columns with a 2-column offset, alternating sides as the user scrolls.

### Interactive Map Markers
Small circular nodes with a pulse animation. Default state is Sand Gold; hover or active state is Earth Red with a surrounding glow effect.

### QR Code Section
A dedicated footer or sidebar module. The QR code should be framed by a Mineral Orange border and feature a subtle "breathing" glow effect to draw the eye for mobile hand-off.

### CTAs (The "Red Marker")
Buttons use the Earth Red (#C43B26) background with neutral-white text. They should be rectangular with a slight 4px rounding and a subtle hover state that increases the outer glow intensity.