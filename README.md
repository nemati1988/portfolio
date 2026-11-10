# Amin Nemati — Portfolio

English, LTR, dark portfolio built with Next.js App Router, TypeScript, Kashi 2.0.0, GSAP / ScrollTrigger, and Lenis.

## Brand and typography

The supplied SVG logo is used unchanged in the header and footer at `public/brand/amin-nemati-logo.svg`. The theme uses its blue `#60A5FA` with coordinated blue surface, glow, focus, and hover shades. The primary font is the locally hosted variable Outfit font in `src/app/fonts/`, including its OFL license. Loading the page does not require Google Fonts access.

Scroll enhancements include staggered section headings and service cards, opposing project-media parallax, project-card entrances, clipped Playground image reveals, a design-system sheet spread, process-line progress, timeline fill, About/credential entrances, contact-arrow rotation, footer entrances, and a page-progress bar. Mobile uses shallower motion and native scrolling. Reduced motion skips these effects. The hero copy stays in place while its decorative layers move.

## Run locally

Use Node.js 20.9 or newer. From this directory:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. Stop with Ctrl+C.

Keep the terminal running while viewing the site. The URL works only while the server process is active. If the terminal closes, run `npm run dev` again.

For a production preview (builds automatically before starting):

```sh
npm start
```

`npm run typecheck` checks TypeScript. `npm run check:smoke` verifies a running server (default port 3000).

## Deploy to Vercel

Import the `personal-website` GitHub repository using **Add New > Project**.
Use the detected **Next.js** preset, root directory `./`, and build command
`npm run build`. Keep the default output directory.

Before deploying, add these server-side environment variables for Production
and Preview in the Vercel project settings:

- `OPENROUTER_API_KEY`: use the value from your local `.env` file.
- `OPENROUTER_MODEL`: `nvidia/nemotron-3.5-super-vl:free`.

Never add a `NEXT_PUBLIC_` prefix to the API key. The local `.env` file is
excluded from Git. Redeploy after changing environment variables. Git pushes
to the connected production branch trigger new deployments automatically.

## Content and images

- Public copy: `src/lib/content.ts`.
- All image slots: `src/lib/assets.ts`. Each has an ID, local path, alt text, aspect ratio, focal position, and sample flag.
- Original sample SVG illustrations: `public/images/`. They were created for this project and are not actual project screenshots.
- Replace a file, or update the slot path and descriptive alt text. Set `sample: false` to remove the label. Keep the frame aspect ratio stable; adjust `focalPosition` for the new crop.
- Every project has a cover and three gallery files. Portrait slot: `amin-portrait`. Design system previews: `tous-foundation`, `tous-components`, `tous-documentation`.
- Regenerate sample illustrations with `node scripts/generate-samples.mjs` only if you intend to overwrite the sample SVG files.

## Ask Amin

The existing `.env` is preserved and ignored by Git. Set `OPENROUTER_API_KEY` there. The server route at `src/app/api/chat/route.ts` uses `nvidia/nemotron-3.5-super-vl:free` by default. Set `OPENROUTER_MODEL` in `.env` to choose a different model, then restart the server. It does not automatically switch models. No API key is passed to browser code. Only public portfolio content and conversation text are sent to OpenRouter.

The route validates message roles and sizes, restricts cross-origin requests, applies a basic per-process rate limit, and has a 30-second upstream timeout. The model receives the shared public content as its knowledge source. Unsupported answers use `That information is not available on this portfolio.` The grounding is prompt based, not a formal factual guarantee.

## Motion and accessibility

Real links and visible server-rendered content form the baseline. Desktop fine-pointer devices get Lenis and full decorative parallax; compact / touch profiles use native scrolling and shallow media travel. Reduced motion disables smoothing, parallax, and entrance transitions, including when the preference changes at runtime. Kashi dialogs supply native modal focus containment, Escape, focus restoration, and scroll lock.

## Verification on this machine

Passed production build, TypeScript, exact Kashi v2 dependency resolution, HTTP checks for the eight sections, six services, all five case-study routes, fifteen gallery slots, thirty local images, invalid chat payload rejection, and a scan confirming the API key is absent from browser bundles.

Live end-to-end tests with `nvidia/nemotron-3.5-super-vl:free` passed: product types, design-system experience, and the exact fallback for an unrelated question all returned HTTP 200. Results are recorded in `CHAT-VERIFICATION.json`. Reasoning is disabled for these short answers, and a strict JSON schema constrains the response format. The previous Gemma model returned upstream HTTP 429.

Browser automation is unavailable in this environment. Visual mobile/tablet/desktop layout, live parallax, reduced-motion switching, keyboard interactions, clipboard, hash history, and image replacement cropping still need browser QA. No real-device performance result is claimed.

The previous architecture guide was not present. The existing portfolio could not be fetched from this environment, so the supplied build brief is the source for copy and dates. Additional professional work is listed by the supplied names without invented descriptions or outcomes.

## Current homepage order

Hero, About, Experience & Credentials, Selected Work, What I Do, Design Systems, Process, and Contact. Me Time occupies the first full-width project row; the remaining four projects form two columns on desktop. The portrait has no text overlay. Resume is the header action. The Playground section and the Golrang Industrial Group / Tookaps entries have been removed from the public content and chatbot knowledge.

Motion varies by section: About uses a portrait wipe and quiet bio fades, projects animate as complete cards with static images, services slide from alternating sides with rotating icons, design-system sheets fan open, process numbers spring into the connecting line, experience uses timeline progress and credential masks, and Contact reveals upward. Fine-pointer devices get a non-interactive blue cursor glow; touch and reduced-motion profiles skip it.

The cursor marker is a 42px ring with a 7px center and a tight glow. About has Based In (with relocation preference) and Specialties. AI workflow includes Interactive Prototyping. Contact has Email, Phone, and Telegram cards plus availability tags. The footer uses the supplied LinkedIn, Dribbble, Behance, and Figma links; profile URLs live in `src/lib/content.ts`. Project covers have no sample badge or independent media motion; the circular link exchanges two arrows diagonally on hover/focus.

Interaction refinement: contact cards use layered blue surfaces, localized pointer light and whole-card hover feedback; opportunity tags have hover feedback; services have a masked border highlight around the pointer. Project image hover scales to 1.1 inside the unchanged frame, and arrow exchange lasts 750ms. The custom cursor uses a manual popover so it stays above dialogs; native cursor hiding is enabled only after its first valid mouse position and is cleaned up on exit/blur. Reduced motion and touch retain the native pointer behavior. The hero status dot is green with expanding rings. Education is removed from credential cards; the footer menu has only Home, About, Selected Work, What I Do, Design System, and Process.

Current interaction update: project hover image scaling is removed. Service and contact cards share identical surface, pointer light and elevation feedback; their icons stay still. The large contact arrow exchanges diagonally on hover/focus, and a circular Back to Top link sits beside Ask Amin. Header text is larger, the custom cursor uses 280ms smoothing, the Explore cue has a traveling highlight, and the About experience link colors only its arrow on hover.

Latest adjustment: the floating Back to Top control is removed. Custom cursor position smoothing is reduced from 280ms to 140ms.

Case-study pages now reuse the homepage contact section and arrow-swap component. All five pages have shared metadata-card surface interactions, whole-cover/gallery-frame entrances, static images with no Sample image badges or image zoom, and the same custom cursor, scroll progress, navigation, chat, footer and reduced-motion behavior. The sample disclaimer remains in Project overview. Case study CTA links target the local contact section.

Cursor/dialog fix: the custom cursor uses a React portal into the currently open native dialog, preserving its last viewport position and 140ms smoothing. A MutationObserver tracks dialog open/close so the popover is recreated above the active dialog immediately, including without a subsequent mouse move. The cursor returns to the page on close, removes native-pointer hiding on cleanup, and retains the touch/reduced-motion fallback. Browser visual verification remains unavailable in this environment.

Case-study presentation update: overview content is left-aligned across all five pages; context/exploration labels and bottom return/contact links are removed. Gallery cards contain only rounded images. Me Time now uses the original homepage cover and `me-time2.jpg`, `me-time3.jpg`, `me-time4.jpg` in that order, with the supplied overview and a simple blue Published case study source link whose only hover effect is color.

All five case-study galleries use `ProjectGallery`: three image links open a Kashi full-screen image dialog with a dark overlay and only a top-right Close button. Escape, focus containment and opener focus restoration come from the native Kashi Dialog. Fine-pointer hover zoom is 1.05 over 850ms inside each unchanged rounded frame; reduced motion disables the zoom. Covers and homepage project images are unaffected.
