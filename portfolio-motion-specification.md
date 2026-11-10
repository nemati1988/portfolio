# Amin Nemati Portfolio Motion and Interaction Specification

Use this file alongside [the portfolio build brief](./amin-nemati-portfolio-build-brief.md) and [the project prerequisites](./project-prerequisites.md). The build brief defines the site’s content, section order, navigation, and Kashi-based visual design. This file defines how those elements respond to scrolling, pointer input, touch, and keyboard interaction. Interface labels and feedback are in English. The updated brief defines nine homepage sections, five featured case studies from [Amin’s current portfolio](https://nemati1988.github.io/portfolio/), and the six services in What I Do. Motion must work with sample images first and with replacement assets later.

## 1. Motion direction

The homepage opens with a centered headline against a near-black canvas, a faint grid, and soft rose and violet glows. Give those background layers different rates of movement as the visitor scrolls past the hero. In Selected Work, use a second moment of depth to draw attention to Amin’s project screens. From there, use smaller reveals and interaction feedback so each section has room to be read.

Give each motion one job. Parallax creates depth, a reveal guides the reading order, and a state transition confirms an action. The two signature effects are **the layered Hero** and **the Selected Work image grid**. Reserve stronger perspective or layout animation for a single supporting visual at a time.

## 2. Implementation stack

| Tool | Responsibility | How to use it here |
| --- | --- | --- |
| GSAP and ScrollTrigger | Scroll-linked transforms, section entrances, and timeline progress | Use a scrubbed tween for continuous depth and a one-time trigger for entrances. ScrollTrigger is included in GSAP and registered as a plugin. |
| @gsap/react | Scoped setup and cleanup in React | Use the existing framework. In React or Next.js, use a scoped useGSAP hook in client-side components. |
| Lenis | Smooth wheel scrolling | Add one page-level instance after the signature scenes work with native scroll. Enable it for the desktop input profile when reduced motion is off. |
| Kashi and CSS | Button, link, focus, hover, press, and dialog state | Use existing Kashi components and theme tokens. Apply small motion to their presentation layers and decorative child elements. |
| GSAP Flip | Optional layout transition in the Design Systems showcase | Register it only if the approved visual needs to transition between two actual layouts. A simpler translate-and-fade composition also satisfies the visual brief. |

~~~bash
npm install gsap @gsap/react
npm install lenis
~~~

Use the equivalent command for the project’s package manager. Install @gsap/react when the existing project uses React. Use the Codrops and React Bits examples to study particular effects. Implement those effects in the stack above so the page has one owner for smooth scrolling and one primary scroll animation system.

## 3. Motion tokens and device profiles

Treat these as initial tuning values. Adjust after reviewing the actual desktop and mobile layouts.

| Token | Starting value | Use |
| --- | --- | --- |
| Feedback | 120–160 ms | Pressed states, icon changes, and button color |
| Hover | 180–220 ms | Card media, border, arrow, and link treatments |
| Panel | 200–260 ms | Menu and chat appearance |
| Reveal | 420–560 ms | Section heading, figure, or card entrance |
| Stagger | 55–75 ms per item | Up to four visible items per batch, with the complete group entering within about 750 ms |
| Enter distance | 12–18 px desktop, 6–10 px compact | Small Y translation on entrances |
| Scroll catch-up | 0.35–0.55 seconds | Soft follow-through for scrubbed desktop scenes |
| Reveal easing | ease-out, such as GSAP power2.out | Discrete entrances and interaction feedback |
| Parallax easing | none inside the scrubbed tween | Use linear progress over the scroll range and let the scrub value provide catch-up |

| Profile | Behavior |
| --- | --- |
| Desktop with a fine pointer, hover, and at least 1,024 px available | Enable full signature parallax. Use restrained pointer-only hover effects. Lenis is eligible after native scroll checks pass. |
| Compact viewport or touch-oriented input | Use native scrolling. Stack cards according to the build brief. Prefer shallow motion inside image frames and short entrances. All labels and actions remain visible and tappable. |
| Reduced motion at any size | Use native scrolling and fully visible content from first render. Use static backgrounds and imagery, instant state changes or a short opacity change, and a static completed timeline. Skip Lenis, scrubbed motion, perspective, and large translations. |
| JavaScript unavailable or enhancement fails | Render the final static layout with visible headings, media, and links. Let the existing site handle actions that require JavaScript. |

Use the project’s existing responsive tokens where practical. Read viewport width and hover capability separately. A wide touchscreen can use the desktop layout with the touch motion profile. Recompute the profile when the viewport or preference changes.

## 4. Homepage motion, section by section

### 01 · Hero

**Signature effect.** Give the grid, glow, and decorative particles their own positioned layers inside the hero. Keep the heading, role pill, bio, and action buttons in normal document flow above them. The rose italic phrase stays in place and readable. Use a small set of SVG or CSS particles for this scene.

| Layer | Desktop travel as the hero leaves the viewport | Compact profile |
| --- | --- | --- |
| Faint grid | 0 to −18 px on Y | Static |
| Rose and violet glows | 0 to −36 px on Y | Static |
| Decorative particles | 0 to −56 px on Y | Static or omitted if they compete with the text |
| Heading, body, and actions | Readable in normal flow at all times | Same behavior |

Use the hero as the ScrollTrigger target. Start at top top and end at bottom top. Link the three decorative transforms to the same progress value with approximately 0.45 seconds of catch-up. The motion reverses when the visitor scrolls back. Clip the decorative wrapper and give it extra bounds so travel never exposes a hard edge. Keep the glow size and blur fixed and move the whole layer.

On a fresh load, the accent underline or decorative glow may fade in once. Render the main copy and calls to action immediately. An anchor landing, reload, or back navigation should show the scene at the current scroll position.

### 02 · Selected Work · #work

**Signature effect.** Adapt the different media speeds in the Elastic Grid Scroll demo. Keep the current portfolio order in the DOM and on every viewport. Animate the visual inside each cover frame. Keep the outer card, category, title, project link, sample label, and grid position stable.

| Desktop placement | Featured projects | Suggested travel |
| --- | --- | --- |
| Left column | Me Time Feature, DigiCarePro | Y from +14 px to −14 px |
| Right column | Tous Design System, My Babylon | Y from −8 px to +8 px |
| Full-width final row | Swiftmaids | Y from +8 px to −8 px within its media frame |
| Compact profile | All five projects in the same order | Y from 0 to −8 px where the crop has room, with native scrolling |

Start each cover’s tween when its frame top reaches 90% of the viewport. Finish when its frame bottom reaches 15%. Use approximately 0.4 seconds of catch-up on desktop. Reserve space with a fixed aspect-ratio frame and keep image crop settings in the asset configuration. Give the active media layer enough overscan for its full travel. A small visible **Sample image** label belongs on the stable frame.

Use the **DigiCarePro** cover for one optional perspective entrance. Rotate a visual layer from about 3° to flat, ending by the time the card reaches the center of the viewport. Use a separate child layer for perspective if the image also has Y travel. Use a flat, fully readable treatment for mobile, reduced motion, or any real dashboard crop that would lose detail. A text-only fallback stays static.

**Card interaction.** On fine-pointer hover, use a small accent border change, up to 2 px of apparent elevation, and about 3–4 px of arrow movement. Use the same accent cues with an immediate visible focus state for keyboard users. Tap or click the existing **View Project** link to open the local detail page. Keep the full-width final row as one normal project link and avoid changing hit areas through motion.

### 03 · What I Do · #capabilities

Use two reveal groups within the six-card services grid on desktop. Reveal **Product Design**, **UI & Interaction Design**, and **Design Systems** first, followed by **UX Strategy & Research**, **Prototyping & Validation**, and **Developer Collaboration**. Trigger a group once when its top reaches about 85% of the viewport. Use a 10–12 px rise, 420–480 ms duration, and about 60 ms of stagger. On compact layouts, use the same document order and reveal a row or card when it enters view.

Keep all service labels and descriptions visible and readable. Treat icons and the product-type labels as supporting details. A short border or color transition can add feedback on fine-pointer hover. Static service cards stay outside the keyboard tab order. If a real link is added, use the established Kashi focus style and keep that link readable from first render.

### 04 · Design Systems · #design-systems

Bring in the section heading and the three pillar cards in reading order when the group enters the viewport. Start around top 85%, use a 12 px rise and a short stagger, and play once. Keep card descriptions available throughout.

**Optional showcase transition.** Use a preview area below the pillars for a single wide sheet that opens into three framed views labeled **Tokens**, **Components**, and **Documentation**. Begin with the brief’s clearly labeled sample graphics. Keep their original-asset replacements in the same frames. Draw from the Codrops layout-switch demo. Reserve the panel’s height from the start and map the visual transition to the stage moving from top 80% to top 30%. Keep the text labels and surrounding layout stable. The open arrangement should be easy to inspect after the transition finishes. On compact screens and with reduced motion, show the three assets in an ordinary stack. If only one usable asset is available, give it a simple figure reveal. Keep the link to the Tous case study visible and independent of the preview state.

### 05 · My Design Process and AI-Assisted Workflow · #process

Lead with the five process steps in the brief. Use an 8–12 px rise and approximately 60 ms of stagger in groups small enough to keep the reveal short. Add a decorative connecting line on desktop if there is room. Keep the numbered step labels stable and readable. Give the four decision factors and the three AI workflow cards separate, quiet one-time entrances. On mobile, preserve the five-step order and use a shallow entrance or static cards.

### 06 · UI Playground · #playground

Adapt the Codrops image-grid effect to the media layer in the bento tiles. The image in a larger tile can move 12–18 px within its frame, while compact tiles use 6–10 px or stay static. Keep titles, categories, descriptions, and interactive hit areas still. Use the effect only on previews with enough crop room. A fine-pointer hover may add a 2–3% zoom on a separate image layer. Touch uses the default image and a short pressed-state cue for linked items. Animate the sample covers and future real images through the same media wrappers. Keep the additional professional work list below the tiles quiet, with an optional one-time group reveal.

### 07 · About Amin · #about

Use the same portrait frame for the **AN** monogram illustration and the future real portrait. Give the framed visual an opacity transition with up to 10 px of Y movement. Follow it with a short stagger on the location, latest-company, and specialties labels. Keep the biography and Experience link visible in a stable position. Changing the portrait should preserve its frame dimensions and the reveal trigger.

### 08 · Experience and Credentials · #experience

Use the existing timeline line and markers. Draw a rose fill down the line as the timeline passes through the central viewport area, starting when its top reaches 75% of viewport height and completing when its bottom reaches 55%. Animate only a decorative fill with a top transform origin. Keep every role, date, marker label, and credential card readable at any progress. Use a short entrance for the credentials column. Render the full line from the start in the reduced-motion profile.

### 09 · Contact and Footer · #contact

Use a single reveal on the closing composition and a soft, localized background glow. Keep the headline and contact actions visible by default. When the circular email action is hovered or focused, move its arrow 3–4 px along the diagonal and make the focus ring visible immediately. Use a short color change and inline confirmation for **Copy Email**. Announce **Email copied** through a polite status region after a successful clipboard write. Keep the footer links quiet and use the same hover and focus styles as the header.

## 5. Navigation, case studies, and chat

| Surface | Interaction specification |
| --- | --- |
| Sticky header | Fade in the translucent surface when the page leaves the hero’s top area. Move or fade the rose active underline when the visible section changes. Use the project’s existing active-link logic and keep a visible indicator in the reduced-motion profile. |
| Anchor links | Keep real href destinations and account for sticky-header height. Use one anchor-scroll path. When using Lenis anchor support, configure and verify the offset in that path. Keep native anchor behavior in the fallback profile. Verify direct hash loads, keyboard activation, and back and forward history. |
| Mobile menu | Use the existing Kashi menu or dialog behavior. Open with a 160–220 ms fade and up to 6 px of translation. Close on a selected navigation item and use the established focus-return behavior for dismissal. In reduced motion, switch immediately or fade briefly. |
| Case study page | Keep the project title and metadata readable immediately on all five pages. Give the cover or a gallery figure one small reveal. Keep the sample label outside the animated media. If gallery images open at full size, use a short dialog fade with standard close and focus behavior. Keep Back to Selected Work functional. |
| Ask Amin launcher and panel | Use a 180–220 ms opacity and 6–8 px translation on open. Give the launcher a brief hover and pressed state. Keep the composer and panel controls stable when messages arrive. Let the chat transcript scroll natively and apply data-lenis-prevent to its scrollable container when Lenis is enabled. |
| Chat message and status | New messages can fade in once. Preserve the visitor’s position if they have scrolled up to read history. Use the existing loading and error states with English labels. In reduced motion use a static **Thinking…** label and instant message display. |

Keep the established menu and chat semantics. If a surface uses a modal dialog, keep its existing focus containment, Escape behavior, and scroll lock. Restore focus to the launcher or the appropriate destination when it closes. If a reveal target receives keyboard focus before its entrance plays, render that target immediately at its final state.

## 6. Integration details

1. **Build from a visible baseline.** Render static content and links in their final layout. Initialize motion after the browser can measure the DOM. Keep above-the-fold content, deep-linked sections, and items already in the viewport visible if the script initializes late. Treat reveals as enhancements of visual layers or safely initialized below-the-fold groups.
2. **Give each animated property one owner.** Use a stable layout wrapper for trigger measurements, a clipped media wrapper for scroll translation, and a child for hover scale or perspective when both effects are needed. Put CSS hover transforms and GSAP scroll transforms on different layers. Use Kashi focus and interaction states on the actual control.
3. **Scope setup and cleanup.** Register ScrollTrigger once in the client animation entry point. Scope useGSAP to each section. Use gsap.matchMedia for responsive and reduced-motion branches and revert the local media context on teardown. If later event callbacks create GSAP animations, use contextSafe and remove the event listeners when the component unmounts. Route changes and React development remounts should leave a single set of active triggers.
4. **Add Lenis after native scroll works.** Create one instance at the page or site-shell level. For the GSAP ticker integration, use Lenis with autoRaf disabled, subscribe ScrollTrigger.update to its scroll event, and run lenis.raf from the GSAP ticker with seconds converted to milliseconds. Use a named ticker callback so it can be removed. On teardown, remove the ticker callback, detach the scroll subscription, and destroy the Lenis instance. Follow the documented Lenis styles and anchor configuration for the installed version.
5. **Refresh geometry only when it changes.** Reserve image sizes and aspect ratios before media loads. Bind triggers to stable frames and read cover, gallery, and portrait paths from the build brief’s asset configuration. When a sample is replaced with a differently shaped real image, adjust crop and focal position within the same frame. If fonts, asynchronously loaded media, or a responsive layout change move trigger boundaries, refresh ScrollTrigger after layout settles. Use invalidation on refresh for values calculated from current geometry. Keep the refresh separate from the frame and scroll callbacks.
6. **Keep per-frame work local.** Animate transforms and opacity on visual layers. Move glow layers instead of changing their blur radius. Use a single local decorative scene in the hero and stop offscreen effects that would otherwise keep running. Keep scrolling and pointer motion out of per-frame React state. Apply temporary layer hints only where profiling shows a benefit.
7. **Respect the current motion preference.** Check prefers-reduced-motion for CSS and JavaScript. If the preference changes while the page is open, revert affected transforms, stop smoothing, and show the static end states. Reinitialize only the effects appropriate to the new profile.

## 7. Build order and acceptance checks

| Pass | Deliverable | Verify before moving on |
| --- | --- | --- |
| 1. Native-scroll baseline | Nine homepage sections, five case-study routes, and local sample images with reserved dimensions | Header links land on the correct heading, including What I Do. All five project links and sample covers are usable when motion initialization is disabled. |
| 2. Signature scenes | Three-layer Hero parallax and opposing Selected Work media movement | Both effects track scroll in either direction. Hero copy and project links stay steady. No blank edges appear inside the covers. |
| 3. Supporting sections | One-time entrances, services reveal, project hover, timeline fill, contact feedback, and the optional Design Systems stage | Test keyboard focus in reveal groups, touch cards, the six services, and copy-email feedback. Preview assets remain readable when the scroll stops mid-effect. |
| 4. Lenis and UI surfaces | Desktop wheel smoothing, anchor offset, and independent chat scrolling | Test opening and closing Ask Amin mid-scroll, wheel-scrolling a long conversation, and using the menu or a deep link with the sticky header visible. |
| 5. Responsive and accessibility review | Full, compact, and reduced-motion profiles | Test narrow mobile, tablet, and desktop in the project’s supported browsers. Resize while scrolling and switch reduced motion on while the page is open. Verify that transforms reset and content is visible. |

Check a cold load, direct links to #work and #capabilities, all five case-study round trips, back and forward navigation, a missing or late-loading image, and a sample-to-original swap with a different source aspect ratio. Verify that removing the sample label leaves the card and trigger geometry stable. Use both fast and slow scrolling. Check that project content does not flash, overflow the viewport, or briefly jump when a font loads. Confirm visible focus and functioning links with a keyboard. Profile on a representative mobile device and reduce image travel or the number of simultaneous effects if scrolling stutters.

## 8. Implementation references and demos

| Reference | Use in this portfolio |
| --- | --- |
| [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) and [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/) | Trigger ranges, scrub, geometry refresh, and responsive motion |
| [GSAP for React](https://github.com/greensock/react) | Client lifecycle, scope, and cleanup |
| [Lenis](https://github.com/darkroomengineering/lenis) | GSAP ticker integration, anchor links, and nested scroll areas |
| [Elastic Grid Scroll demo](https://tympanus.net/Tutorials/ElasticGridScroll/) and [source](https://github.com/codrops/ElasticGridScroll) | Different media speeds in Selected Work |
| [Rotating On-Scroll demo](https://tympanus.net/Development/RotatingOnScrollAnimations/) and [source](https://github.com/codrops/RotatingOnScrollAnimations) | Perspective entrance for the DigiCarePro cover |
| [Image Layout Animations demo](https://tympanus.net/Development/ScrollBasedLayoutAnimations/), [source](https://github.com/codrops/ScrollBasedLayoutAnimations), and [GSAP Flip](https://gsap.com/docs/v3/Plugins/Flip/) | Optional Design Systems stage |
| [Image Grid Scroll demo](https://tympanus.net/Development/ScrollAnimationsGrid/) and [source](https://github.com/codrops/ScrollAnimationsGrid) | Image movement within Playground tiles |
| [React Bits Scroll Float](https://reactbits.dev/text-animations/scroll-float) and [Tilted Card](https://reactbits.dev/components/tilted-card) | References for section entrances and card hover |
| [MDN reduced-motion guidance](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) and [W3C animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) | Motion preference and accessibility |
