# GitHub Copilot Prompt: Pro Map Consultancy visual redesign

Paste everything below this line into GitHub Copilot Chat (Agent mode, with the website repository open).

---

## 0. Your role and the goal

You are a senior front-end engineer and UX designer. Restyle the existing Pro Map Consultancy website (https://promapconsultancy.github.io/website/) into a modern, trustworthy, innovative look for a government advisory firm. The audience is senior government officers, procurement committees and policy teams. The site must feel authoritative but not old, and innovative but not flashy.

This is a VISUAL redesign. Do not rewrite the content.

### Rules of engagement
1. First inspect the repository: find the build system (plain HTML, Jekyll, Eleventy, Astro or other), the shared layout or partials, the CSS files, and the JavaScript for the navigation and the "Start a Conversation" modal. Tell me what you found before making changes.
2. Keep all existing copy, headings, URLs, page structure, anchor IDs (for example `#public-policy-governance`), meta tags and the skip link. Only change copy if I explicitly ask.
3. Keep the contact placeholders (address, phone, email, "Enquiry routing not configured" notice) exactly as they are. Do not invent a form backend.
4. Centralise the design in CSS custom properties (design tokens) in one shared stylesheet, and refactor repeated styles into reusable components. No inline colours, and no hard-coded hex values outside the token file.
5. Do not add heavy frameworks. Plain CSS (or the existing build tooling) plus small vanilla JavaScript only. Fonts may come from Google Fonts with `display=swap`.
6. Work in this order and commit after each step: (a) tokens, icon sprite and base styles, (b) header, navigation and footer, (c) shared components including the motion utilities (`data-reveal`, hover and focus transitions), (d) each page in the order Home, About, Practice Areas, Our Method, Who We Serve, Ways to Engage, Contact, (e) responsive and accessibility pass.
7. At the end, give me a checklist of what changed and anything you could not do.

---

## 1. Design direction (the idea in one paragraph)

"Ink, ivory and one confident indigo." A warm off-white canvas, near-black ink for text and for one dramatic dark hero block per page, and a single electric indigo as the only brand colour. Restraint is the premium signal: one primary action per screen, hairline borders instead of heavy shadows, generous white space, large confident typography, and numbers or structure doing the persuading rather than decoration.

The brand colour is deliberately indigo (not green, amber or red), because the firm sells data, dashboards and decision tracking. Green, amber and red are reserved for status meaning only (on track, at risk, delayed) and must never be used as decoration or brand colour.

The old theme colour was `#102B3F` (navy). Replace it everywhere, including `<meta name="theme-color">`, with the new ink value below.

---

## 2. Design tokens

Create these as CSS custom properties on `:root`:

```css
:root {
  /* Surfaces */
  --canvas: #F7F7F5;          /* page background (warm off-white) */
  --surface: #FFFFFF;         /* cards */
  --ink: #14171F;             /* primary text and dark hero/footer */
  --ink-2: #1D212C;           /* slightly lighter dark surface, for nested dark cards */
  --line: #E6E6E1;            /* hairline borders on light surfaces */
  --line-dark: #323847;       /* hairline borders on dark surfaces */

  /* Text */
  --text: #14171F;
  --text-secondary: #5B6070;
  --text-muted: #6B7080;
  --text-on-dark: #FFFFFF;
  --text-on-dark-secondary: #A9AEBF;

  /* Brand (indigo) */
  --brand: #4338CA;           /* primary buttons, links, active states on light */
  --brand-hover: #3730A3;
  --brand-tint: #EEF0FF;      /* chips, hover backgrounds, soft panels */
  --brand-on-dark: #818CF8;   /* accents, links and italics on dark surfaces */
  --brand-on-dark-tint: #2A2F4A;

  /* Status (data meaning only, never decoration) */
  --ok: #10B981;   --ok-tint: #D1FAE5;   --ok-text: #065F46;
  --warn: #F59E0B; --warn-tint: #FEF3C7; --warn-text: #92400E;
  --risk: #E11D48; --risk-tint: #FFE4E6; --risk-text: #9F1239;

  /* Shape and rhythm */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 72px; --space-9: 112px;
  --container: 1200px;
  --focus-ring: 0 0 0 3px rgba(67, 56, 202, 0.35);
}
```

Colour proportions: roughly 60% canvas and white, 30% ink, 10% indigo. Indigo is for actions, links, numbering, progress and highlights only. Never colour large areas with it.

Contrast must meet WCAG AA: body text at least 4.5:1, large text at least 3:1. On dark surfaces, primary buttons use `--brand-on-dark` as background with `--ink` text.

---

## 3. Typography

- Headings: a refined serif with character. Use "Fraunces" (Google Fonts; weights 400 and 500, optical size on) for H1 and H2. Keep the existing italic emphasis pattern, for example "Governance, *Engineered.*", where the italic word takes `--brand` on light backgrounds and `--brand-on-dark` on dark ones.
- Body, UI, navigation, buttons and labels: "Inter" (weights 400, 500, 600).
- Scale (fluid with `clamp`): H1 `clamp(2.5rem, 5vw + 1rem, 4.75rem)` with line-height 1.05 and slightly negative letter-spacing; H2 `clamp(1.875rem, 2.5vw + 1rem, 3rem)`; H3 1.25 to 1.5rem; body 1.0625rem with line-height 1.65; small and label text 0.8125rem.
- Section eyebrows (for example "Our practices", "The problem", "Who we serve"): uppercase, 0.75rem, letter-spacing 0.12em, weight 600, `--brand` on light or `--brand-on-dark` on dark, with a short 24px indigo rule before the text.
- Large index numbers (01, 02, 03 and so on): Fraunces, `--brand`, light weight, 2rem to 3rem, tabular figures.
- Maximum line length for paragraphs: 65 to 72 characters.

---

## 4. Global layout rules

- Container width `--container` with 24px side padding on mobile and 40px on desktop.
- Vertical section rhythm: `--space-8` on mobile, `--space-9` on desktop.
- Alternate sections between canvas, white, and one dark ink band per page. Use at most one full dark section in the body of a page plus the footer, so the dark block always feels intentional.
- Cards: `--surface`, `1px solid var(--line)`, `--radius-md`, padding 24 to 32px, no drop shadows. On hover, the border becomes `--brand` and the card lifts 2px (150 to 200ms ease-out).
- Links: `--brand`, underline on hover with 2px offset. Arrow links ("View all nine practices →") animate the arrow 4px to the right on hover.
- Motion: subtle only. Full specification is in section 8 (motion system); icons are in section 7 (icon system). Follow both on every page.

---

## 5. Shared components (build once, reuse on every page)

### 5.1 Header and navigation
Existing items, in this order: Home, About Us, Practice Areas, Our Method, Who We Serve, Ways to Engage, Contact, plus the "Start a Conversation" button. Keep all hrefs.
- Sticky header, height 72px, background `rgba(247,247,245,0.85)` with `backdrop-filter: blur(10px)` and a 1px bottom `--line` that appears after scrolling 8px.
- Logo: "**Pro Map** Consultancy" with "Pro Map" in weight 600 and "Consultancy" in weight 400, followed by a small indigo dot or a 6px indigo square mark.
- Nav links: Inter 500, 0.9375rem, `--text-secondary`; hover and current page become `--text` with a 2px indigo underline offset 8px. Mark the current page with `aria-current="page"`.
- "Start a Conversation" is the single primary button in the header (see 5.2).
- Between 900px and 1200px, reduce gaps rather than wrapping. Below 900px, collapse to a full-screen mobile menu opened by the existing "Open navigation" control (min 44x44px tap target): ink background, large Fraunces links stacked with 1px dividers, the primary button at the bottom, close with the Escape key, trap focus, and restore focus on close.

### 5.2 Buttons
- Primary: background `--brand`, white text, Inter 600, padding 14px 24px, `--radius-sm`, hover `--brand-hover`, and an arrow icon "↗" or "→" after the label. On dark surfaces: background `--brand-on-dark`, text `--ink`.
- Secondary: transparent with `1px solid var(--line)` (on dark: `--line-dark`), text `--text`; hover fills `--brand-tint` (on dark: `--brand-on-dark-tint`).
- Only one primary button per viewport region. All focus states use `--focus-ring`, never removed.

### 5.3 Dark hero block (used at the top of every page)
- Ink background, `--radius-lg`, inset 12 to 16px from the viewport edges with the canvas visible around it (a floating panel look), padding 72px 48px on desktop and 40px 24px on mobile.
- Content: eyebrow, H1 in white with the italic accent word in `--brand-on-dark`, supporting paragraph in `--text-on-dark-secondary` (max 52ch), then buttons.
- Add a subtle flat decorative layer on the right side: an SVG line pattern (thin `--line-dark` strokes forming a contour-map or grid motif that suggests "map" and "ground", matching the firm name), at low contrast. No gradients, glows or stock photos.

### 5.4 Numbered item (01, 02, 03 ...)
Large Fraunces numeral in `--brand` on the left or top, title in H3, description in `--text-secondary`. Separate items with 1px `--line` rules instead of boxing every item.

### 5.5 Chips and tags
Pill shape, `--brand-tint` background, `--brand` text, 0.8125rem, weight 500, padding 4px 12px.

### 5.6 CTA band (bottom of every page)
Full-width ink panel with `--radius-lg`, centred large Fraunces headline in white, supporting line in `--text-on-dark-secondary`, one primary button "Start a Conversation" (dark-surface variant).

### 5.7 Footer
Ink background. Four zones: logo and tagline ("Governance, Engineered." and "From the Secretariat to the Last Mile."), page links (About Us, Practice Areas, Our Method, Ways to Engage, Contact; also add Who We Serve if it is missing from the footer), a short line "Government. Policy. Engineering. Data.", and the copyright "© 2026 Pro Map Consultancy". Links in `--text-on-dark-secondary`, hover white. 1px `--line-dark` top rule between the main footer and the copyright row.

### 5.8 "Start a Conversation" modal
Keep the existing behaviour, fields (Name, Organisation, Email, Mandate or challenge) and the "Enquiry routing not configured" notice.
- Overlay `rgba(20,23,31,0.6)` with blur 4px, modal white, `--radius-lg`, max-width 560px, padding 32px.
- Labels above inputs (Inter 500, 0.875rem), inputs 48px high, `1px solid var(--line)`, `--radius-sm`, focus uses `--focus-ring` and a `--brand` border.
- The notice uses a `--warn-tint` background with `--warn-text` and a small info icon, because it is a status message.
- Accessibility: `role="dialog"`, `aria-modal="true"`, labelled by its heading, focus trapped, Escape closes, focus returns to the trigger, and the close "×" is a 44x44px button with an `aria-label`.

---

## 6. Page-by-page instructions

### 6.1 Home (`/`)
Sections in the existing order:
1. **Hero.** Dark hero block. Eyebrow "Government advisory and consulting". H1 "Governance, *Engineered.*" Keep the paragraph. Buttons: primary "Start a Conversation", secondary "Explore Our Practices". Right side: turn the existing "Public Impact" graphic (01 Policy, 02 Engineering, 03 Data, 04 Delivery, and the ring/cycle Understand, Engineer, Mobilise, Measure, labelled "Ground to outcome / Integrated governance system") into a clean SVG diagram: four labelled nodes on concentric thin lines, one indigo node highlight, label text in white and `--text-on-dark-secondary`. Place the line "From the Secretariat to the Last Mile." as a small caption below. Make the diagram responsive and hidden from screen readers if decorative (`aria-hidden`), with the text equivalents present elsewhere.
2. **Integrated system strip.** The four captions (Policy: Judgement for public mandates; Engineering: Precision for public assets; Data: Evidence for decisions; Delivery: Outcomes through implementation) as a 4-column row of cards with a small line icon each (Tabler or Lucide outline icons, 24px, `--brand`), stacking to 2 and then 1 column.
3. **The problem.** White section. Eyebrow "The problem", H2 "Ambition is not the missing resource.", paragraph, then the four examples (a lake beautified but not restored, a heritage town, an idle municipal plot, dashboards that do not answer decisions) as numbered items in a 2x2 grid with hairline separators.
4. **Our point of view.** Canvas section. Eyebrow, H2 "Five beliefs guide every mandate." Five large rows: number, bold statement (H3, for example "Resources are rarely missing.") and the second line in `--text-secondary` ("They are misallocated."). Use a two-column layout on desktop (sticky heading on the left, rows on the right). Below, the pull line "Ground reality before the drawing board." in large Fraunces italic with the "See our method" arrow link.
5. **Our practices.** Heading "Many lenses. One mandate." and the "View all nine practices →" link. Show the nine practices as a 3x3 grid of cards (2 columns on tablet, 1 on mobile). Each card: index number, title, one-line description, and a "↗" arrow in the corner; the whole card is one link to its anchor on `/practice-areas/`. Hover: border `--brand`, arrow turns indigo and moves.
6. **CTA band.** "Every district has a resource waiting for its highest use." with the supporting line and the primary button.

### 6.2 About Us (`/about/`)
1. Hero (dark): eyebrow "About us", H1 "The officer, field worker and citizen come before the drawing board." Use a slightly smaller H1 size here because the headline is long.
2. **Who we are.** Two-column: left eyebrow and H2 "A government-first advisory firm."; right the two paragraphs, with the first paragraph set larger (1.25rem).
3. **What we believe.** H2 "Public value is created by joining lenses." The four statements (Policy must work in the field, Engineering must serve public purpose, Data must support decisions, Implementation must remain measurable) as four large typographic rows with an indigo index and a thin separator, in an indigo-tinted (`--brand-tint`) panel.
4. **Leadership.** H2 "Founders lead the work." Two profile cards side by side: the role label ("01 / Governance, Technology and Public Systems"), the title (Founder and Managing Partner / Co-founder and Managing Partner) and the description. Reserve a 96px circular photo slot at the top of each card, styled as a neutral placeholder with initials until real photos are added. Do not invent names.
5. **How we work together.** H2 "One team, multiple disciplines." Four discipline cards (Policy and advisory, Engineering, Data and technology, Field and evaluation) with a line icon and the one-line description. This is the same card style as the Home integrated system strip.
6. CTA band.

### 6.3 Practice Areas (`/practice-areas/`)
1. Hero (dark): eyebrow "Practice areas", H1 "Nine lenses. One integrated team."
2. **Sticky practice index.** Directly under the hero, a horizontal sticky sub-navigation with the nine numbers 01 to 09 as small circular chips linking to `#public-policy-governance`, `#urban-planning-asset-monetisation`, `#agriculture-rural-economy`, `#tourism-destination-development`, `#lakes-water-body-rejuvenation`, `#mass-gathering-event-management`, `#data-analytics-digital-governance`, `#social-impact-assessment`, `#climate-energy-infrastructure`. The active chip is highlighted indigo using IntersectionObserver scroll-spy. Smooth scroll with `scroll-margin-top` so headings clear the sticky headers.
3. **Nine practice sections**, each with the existing `id`. Alternate the background between canvas and white. Layout per section: left column (sticky on desktop) with the big indigo numeral, H2 title, the tagline in Fraunces italic and the intro paragraph; right column with the "Services" heading and the bullet list shown as rows with a small indigo check or arrow marker and 1px separators. Keep every service text exactly as is.
4. CTA band: eyebrow "A mandate rarely fits one practice", H2 "Bring us the whole problem."

### 6.4 Our Method (`/our-method/`)
1. Hero (dark): eyebrow "Our method", H1 "Ground to Outcome: six steps, no templates."
2. **Six-step timeline.** A vertical timeline on desktop with a 2px `--line` spine and indigo circular nodes (01 to 06); cards alternate sides, or sit all on one side for simplicity. Each step: numeral, title (Read the ground, Understand the policy, Map and augment resources, Optimise before you build, Translate best practice, Engineer, deliver and measure) and description. On scroll the spine fills with indigo up to the current step. On mobile, it becomes a single column with the spine on the left. Respect reduced motion (no fill animation).
3. **How our approach differs.** Three cards (Multi-domain by design, Technology as a tool, Every tier of government) in a 3-column grid.
4. Closing statement in large Fraunces on a dark ink panel: "We bring the depth of a large consultancy and the field speed of a start-up." and the primary button "Start a Conversation".

### 6.5 Who We Serve (`/who-we-serve/`)
1. Hero (dark): eyebrow "Who we serve", H1 "Built for every tier of government."
2. **Six audiences** as a 3x2 card grid (2 and 1 columns responsive), each with an index, title and the one-line scope (State ministries and departments; Missions, authorities and corporations; District administrations; Urban local bodies; Gram Panchayats and community institutions; Development partners and CSR foundations). Optionally arrange them visually from top tier to last mile with a thin connecting line across the grid to echo "From the Secretariat to the Last Mile."
3. **Also in our ecosystem.** H2 "Public value also depends on delivery partners." Show the four items (Public sector undertakings, Banks, Independent statutory bodies, Multinational companies delivering government projects) as large chips or a simple inline list on a `--brand-tint` panel.
4. CTA band (reuse the standard component).

### 6.6 Ways to Engage (`/ways-to-engage/`)
1. Hero (dark): eyebrow "Ways to engage", H1 "Choose the model that fits the mandate."
2. **Six engagement models** as a 3x2 grid of cards. Each card: index, title, description, and at the bottom, a "Suited to" label (small uppercase eyebrow) followed by the audience line as a chip row or plain text. Models: Strategy and policy assignment; Programme management unit; Technology-enabled monitoring; Assessment and evaluation; Project management consultancy; Stuck project turnaround.
3. **Why clients choose us (comparison).** H2 "What changes when we enter a mandate." Build a two-column comparison table: the left column ("Typical consultancy") shows the five "template" lines in `--text-muted` with a subtle strikethrough or a muted cross icon, the right column ("Pro Map") shows the five matching lines in `--text` weight 500 with an indigo check icon. On mobile, stack each pair vertically (old above, new below). Use semantic table or list markup that is readable by screen readers. Keep the exact copy (for example "A template carried from another state" vs "A solution built from ground reality").
4. Closing statement and primary button on an ink panel: "We bring the depth of a large consultancy and the field speed of a start-up."

### 6.7 Contact (`/contact/`)
1. Hero (dark, shorter): eyebrow "Mandate enquiry", H1 "Bring us the problem no template could solve." plus the intro lines ("A lake that will not stay clean..." and "Tell us what is stuck...").
2. Two-column layout on desktop. Left: contact details cards for Office address, Phone and Email with line icons; keep the placeholders as they are (the `tel:` and `mailto:` links remain). Right: the "Prepare the mandate details" panel, a white card with the "Enquiry routing not yet configured" notice styled as a status message (`--warn-tint`) and the checklist text (organisation, public problem, geography, timeline, decision-maker, and the point where delivery is stuck) shown as a tidy list with small indigo markers, plus the warning not to submit sensitive information.
3. Keep the "Development placeholders: replace before public launch" notice visible as a small status tag (`--warn-tint`), so it is not forgotten.
4. No CTA band on this page (the page itself is the CTA).

---

## 7. Icon system (apply to every page)

### 7.1 Rules
- Icon set: **Lucide** (MIT licence, outline style). Embed as an inline SVG sprite (`<symbol>` plus `<use>`) in the shared layout, so there are no extra network requests and no icon font. Do not mix in another icon set, emoji or stock clip art.
- Style: 24px grid, stroke width 1.5, round caps and joins, `stroke="currentColor"`, no fills. Inline icons next to text are 20px; large feature icons are 24px inside a container.
- Feature-icon container: 44x44px (48px on desktop cards) rounded square (`--radius-sm`), background `--brand-tint`, icon colour `--brand`. On dark surfaces: background `--brand-on-dark-tint`, icon `--brand-on-dark`. On card hover, the container becomes `--brand` with a white icon (150ms).
- Decorative icons get `aria-hidden="true"` and `focusable="false"`. An icon that is the only content of a control (menu, close) gets an `aria-label` on the control.
- Status icons (check, alert, info) use status colours only when they carry status meaning. Everything else stays indigo or neutral.

### 7.2 Icon mapping (use these, or the closest Lucide equivalent)
- **Header and global:** menu (open navigation), x (close, modal close), arrow-up-right (primary buttons and card corners), arrow-right (text links), chevron-down only if a dropdown is ever added, info and alert-triangle (notices).
- **Home, four disciplines:** Policy = `landmark`; Engineering = `ruler` (or `hard-hat`); Data = `bar-chart-3`; Delivery = `flag`.
- **Nine practices (Home cards and Practice Areas):** 01 Public Policy and Governance Reform = `scale`; 02 Urban Planning, Design and Asset Monetisation = `building-2`; 03 Agriculture and Rural Economy = `sprout`; 04 Tourism and Destination Development = `map-pinned`; 05 Lakes and Water Body Rejuvenation = `waves`; 06 Mass Gathering and Cultural Event Resource Management = `users-round`; 07 Data, Analytics and Digital Governance = `database`; 08 Social Impact Assessment and Evaluation = `clipboard-check`; 09 Climate, Energy and Infrastructure Engineering = `zap`.
- **About, "One team, multiple disciplines":** Policy and advisory = `file-text`; Engineering = `wrench`; Data and technology = `monitor-smartphone`; Field and evaluation = `map`.
- **Our Method, six steps:** 01 Read the ground = `footprints`; 02 Understand the policy = `scroll-text`; 03 Map and augment resources = `layers`; 04 Optimise before you build = `sliders-horizontal`; 05 Translate best practice = `languages`; 06 Engineer, deliver and measure = `rocket`. Method differentiators: Multi-domain by design = `blocks`; Technology as a tool = `cpu`; Every tier of government = `network`.
- **Who We Serve, six audiences:** State ministries and departments = `landmark`; Missions, authorities and corporations = `target`; District administrations = `map-pin`; Urban local bodies = `building`; Gram Panchayats and community institutions = `trees`; Development partners and CSR foundations = `handshake`. Ecosystem: Public sector undertakings = `factory`; Banks = `banknote`; Independent statutory bodies = `gavel`; Multinational companies delivering government projects = `globe`.
- **Ways to Engage, six models:** Strategy and policy assignment = `compass`; Programme management unit = `layout-dashboard`; Technology-enabled monitoring = `activity`; Assessment and evaluation = `search-check`; Project management consultancy = `hard-hat`; Stuck project turnaround = `life-buoy`. Comparison table: `x` (muted) for the template column, `check` (indigo) for the Pro Map column.
- **Contact:** Office address = `map-pin`; Phone = `phone`; Email = `mail`; checklist markers = `check`.
- **Practice service lists:** each service row uses a small `corner-down-right` or `check` marker in `--brand`, 16px.

---

## 8. Animation and motion system

### 8.1 Principles
Motion should feel calm, precise and purposeful (government audience): it guides attention and confirms interaction, and is never decorative noise. Animate only `transform` and `opacity` (and `stroke-dashoffset` for SVG lines). Never animate layout properties (width, height, top, left, margin). No animation libraries: use CSS, the Intersection Observer API and small vanilla JavaScript.

### 8.2 Motion tokens
```css
:root {
  --dur-fast: 150ms;    /* hover, focus, colour changes */
  --dur-base: 250ms;    /* menus, modals, small movements */
  --dur-slow: 600ms;    /* scroll reveals, hero entrance */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
}
```

### 8.3 Specific animations
1. **Hero entrance (each page, on load):** eyebrow, H1, paragraph and buttons fade and rise 16px, staggered 80ms apart, using `--dur-slow` and `--ease-out`. The decorative contour or grid SVG on the dark hero draws itself in with a `stroke-dashoffset` line animation (1.2s, once).
2. **Home hero diagram:** nodes (Policy, Engineering, Data, Delivery) fade in sequentially (100ms stagger). A single small indigo dot travels slowly around the ring through Understand, Engineer, Mobilise and Measure (about 24s per loop, linear). The animation pauses when the hero is off-screen or the tab is hidden (use IntersectionObserver and `document.visibilitychange`).
3. **Scroll reveal (all sections):** elements marked `data-reveal` fade in and rise 16px when 15% visible, once only (unobserve after reveal). Items inside a grid or list stagger by 60ms using a `--i` custom property. Applies to cards, numbered items, belief rows, service rows and timeline steps. Content must be visible without JavaScript (add the hidden initial state only when JS has set a `js` class on `<html>`).
4. **Header:** gains a bottom hairline and a blurred background after scrolling 8px (fade over `--dur-fast`). Nav link underline slides in from the left on hover (transform scaleX, 200ms). On the Practice Areas page, the sticky index chips highlight with scroll-spy and the active chip transitions its background over `--dur-fast`.
5. **Buttons:** hover darkens the background and shifts the arrow icon 3px right and 3px up for "arrow-up-right" (`--dur-fast`). Press scales to 0.98. Focus shows the focus ring with a 150ms fade.
6. **Cards:** hover lifts 2px, border turns `--brand`, the feature-icon container fills indigo with a white icon, and the corner arrow moves 4px (all `--dur-fast`, `--ease-out`). Keyboard focus-within triggers the same state.
7. **Text links with arrows ("View all nine practices →", "See our method"):** arrow slides 4px right on hover and focus.
8. **Our Method timeline:** the vertical spine fills with indigo as the user scrolls (use CSS scroll-driven animation `animation-timeline: view()` or `scroll()` as progressive enhancement, with a small IntersectionObserver fallback). Each step's node scales from 0.6 to 1 with a soft indigo ring pulse once when it enters the viewport.
9. **Mobile menu:** overlay fades in over `--dur-base`; links rise 12px and fade in with a 40ms stagger; closing reverses faster (150ms). Body scroll is locked while open.
10. **"Start a Conversation" modal:** overlay fades in; the modal fades and scales from 0.96 to 1 over `--dur-base`. Closing reverses in 150ms. Focus moves into the modal after the open transition begins and returns to the trigger on close.
11. **Page transitions:** enable cross-document View Transitions as progressive enhancement (`@view-transition { navigation: auto; }`) with a short 200ms cross-fade, and keep the sticky header fixed during navigation (`view-transition-name: site-header`). Browsers without support navigate normally.
12. **Notices (Enquiry routing, development placeholders):** a subtle one-time fade-in only. No pulsing, shaking or attention-grabbing loops.

### 8.4 Reduced motion and performance
- Wrap all non-essential motion in `@media (prefers-reduced-motion: no-preference)`. With reduced motion: no scroll-reveal movement (content simply shows), no orbit dot, no line-draw, no timeline fill; keep only instant colour and opacity changes.
- Do not run any infinite animation except the slow hero orbit (and pause it off-screen). Do not use `will-change` globally; apply it only during an active animation and remove it afterwards.
- Do not cause layout shift: reserve space for animated elements and keep reveal transforms small.
- Verify there is no jank (60fps) on a mid-range phone in Chrome DevTools performance throttling (4x CPU slowdown).

---

## 9. Responsive, accessibility, performance and SEO

- Breakpoints: 480, 768, 1024 and 1280px. Mobile-first CSS. Test at 360px wide with no horizontal scrolling.
- Tap targets at least 44x44px. Visible focus on every interactive element. Keep the "Skip to content" link and make it visible on focus using the primary button style.
- One H1 per page, logical heading order, landmarks (`header`, `nav`, `main#main-content`, `footer`), `aria-current` on the active nav link, meaningful `alt` text or `aria-hidden` for decorative SVGs.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`: for now, keep a light theme only, but structure tokens so a dark theme can be added later by redefining the variables.
- Performance: preload the two font files, use `font-display: swap`, inline critical CSS only if the build already supports it, SVG for all graphics, no images above 200KB. Target Lighthouse scores of 90 or more for Performance, Accessibility, Best Practices and SEO.
- Update `<meta name="theme-color">` to `#14171F` on every page. Keep every `title`, `meta description` and Open Graph tag unchanged. Add a simple SVG favicon in indigo if none exists.

---

## 10. Optional phase 2 (do NOT build unless I ask)

Prepare, but do not enable, a component called "Live decision dashboard teaser" for the Home page: three KPI cards, an indigo progress-bar chart by sector and a decision log with status chips (On track in `--ok-tint`, At risk in `--warn-tint`, Delayed in `--risk-tint`). Use placeholder data clearly marked as sample. This will showcase the firm's data and decision-tracking capability later.

---

## 11. Definition of done

- [ ] All seven pages and the modal use the new tokens, with no leftover navy or old colours.
- [ ] Every card, step, audience, practice and contact item has its Lucide icon from section 7, in a consistent container style.
- [ ] All animations from section 8 are implemented, work without JavaScript (content stays visible), and are disabled or simplified under reduced motion.
- [ ] Header, mobile menu, footer and modal are consistent across every page.
- [ ] Every page has a dark hero, the correct sections in the original order and the closing CTA (except Contact).
- [ ] Practice Areas has the sticky index with scroll-spy and working anchors.
- [ ] All copy, links, anchors and placeholders are unchanged.
- [ ] Keyboard navigation, focus states and AA contrast verified.
- [ ] Layout verified at 360, 768, 1024 and 1440px.
- [ ] Summary of changes and open questions delivered at the end.
