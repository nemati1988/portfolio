# Amin Nemati Portfolio Build Brief

Build an English-language personal website for **Amin Nemati, Digital Product Designer**.

- Use the [Sepanta Pouya homepage](https://www.sepantapouya.com/) as the visual reference for the dark canvas, centered hero, rose accents, and rounded showcase cards.
- Use [Amin’s current portfolio](https://nemati1988.github.io/portfolio/) as the source for the five featured projects and their detail pages, Amin’s introduction, and the six services in **What I Do**. Use the supplied `comprehensive_portfolio_architecture_guide.md` for supplementary work, credentials, and other background. Where the two sources give different dates for the same role, follow the current portfolio.
- Use [the project prerequisites](./project-prerequisites.md) for Kashi and OpenRouter and [the motion specification](./portfolio-motion-specification.md) for animation and interaction. Use English and left-to-right layout throughout.

The homepage should make it easy to see Amin’s work, understand what he offers, and get in touch. The initial build must use replaceable sample images in every applicable visual slot. Amin will add the original images later.

## Visual System

| Reference pattern | Apply it to Amin’s website |
| --- | --- |
| Near-black canvas with a faint grid and rose-to-violet glow | Use Kashi’s dark theme as the default. Keep the grid and glows faint and concentrated around the hero and contact section. |
| Oversized sans-serif headline with one rose italic serif phrase | Use this contrast in the hero and closing headline. Keep body copy in a readable sans-serif and use small, letter-spaced labels above section headings. |
| Compact top navigation with an accent pill | Use a sticky header. Blend it into the hero at the top and give it a translucent dark surface when scrolled. Use a rose underline for the active section. |
| Wide bordered panels and rounded cards | Group related content in charcoal panels with fine borders. Reserve the largest cards for project imagery and the portrait. Use a circular arrow on linked cards. |
| Subtle glow and motion on interactive elements | Use a short border, opacity, or elevation transition on hover and focus. Keep the hero copy stable. Reduce decorative motion when the user requests it. |

Use a centered content width of approximately 1,140 px, 24 px desktop grid gaps, and 16–20 px mobile gutters. Treat these as starting values and map them to the closest Kashi spacing tokens. Use Kashi’s components, icons, typography, radii, and focus states. Apply the rose accent and decorative backgrounds through portfolio-level theme styles.

## Header

| Item | Destination or behavior |
| --- | --- |
| Amin Nemati wordmark | Homepage top |
| Work | `/#work` |
| What I Do | `/#capabilities` |
| Design Systems | `/#design-systems` |
| Process | `/#process` |
| About | `/#about` |
| Resume | Open the [public resume](https://drive.google.com/file/d/1j0LvUEWV6tPRLjKSewy3b4QQXVx7CmYz/view) |
| Let’s Talk | `/#contact` |

Put the wordmark on the left, the navigation in the middle, and **Let’s Talk** in a rose pill on the right. Collapse the links into a labeled menu on mobile. Link to **Experience** in the footer and from About. Keep anchor targets clear of the sticky header from both the homepage and case-study pages.

## Homepage

Use the following nine sections in order. The **Layout** instructions describe implementation. The headings, quotes, labels, and table copy are written for the published site.

### 01 · Hero

**Layout.** Recreate the centered composition of the visual reference. Stack a role pill, large headline, narrow introduction, and two rounded actions. Use a faint grid and ambient rose and violet glows behind the text. Emphasize the last phrase of the headline in rose italic serif. Keep the hero typography-led and place the portrait slot in About.

- **Role pill** — Product Designer · B2B & B2C · Design Systems
- **Headline** — I make complex products *easier to use.*
- **Intro** — I’m Amin Nemati, a Product Designer based in Mashhad, Iran. I have over four years of experience designing enterprise and consumer products, including mobile apps, dashboards, and design systems. I simplify complex workflows through information architecture, user flows, and interface design, working closely with technical teams.
- **Primary action** — View Selected Work → `#work`
- **Secondary action** — Get in Touch → `#contact`

### 02 · Selected Work · `#work`

**Layout.** Put all five featured projects from the current portfolio on the homepage in the order below. Use two image-led columns on desktop and one column on mobile. Give Swiftmaids a full-width final row on desktop, with a framed cover beside its text where space permits. Each card shows a cover, title, category, and one-sentence summary. Use **View Project** for the common link label and a circular arrow. Each card leads to its own detail page in the new site. Use the existing route slug where the project’s routing supports it, including the casing of `digicaRepro`.

**Section intro.** Selected product design work across mobile apps, dashboards, design systems, and websites.

| Project | Category | Card copy | Current detail page |
| --- | --- | --- | --- |
| Me Time Feature | Concept Case Study · Mobile App | A LinkedIn concept that helps people revisit saved posts and articles through reading schedules and reminders. | [Me Time](https://nemati1988.github.io/portfolio/work/me-time) |
| Tous Design System | Design System · Cross-platform | A shared library of reusable components, tokens, and documentation for consistent product design and development. | [Tous](https://nemati1988.github.io/portfolio/work/tous-design-system) |
| DigiCarePro | Healthcare · Web Dashboard | A healthcare dashboard that makes clinical information easier to navigate and supports communication between patients and providers. | [DigiCarePro](https://nemati1988.github.io/portfolio/work/digicaRepro) |
| My Babylon | Fintech · Mobile App | A mobile banking concept for Tajikistan that turns complex financial tasks into clearer user journeys. | [My Babylon](https://nemati1988.github.io/portfolio/work/my-babylon) |
| Swiftmaids | Service Website | A responsive booking experience for a Canadian cleaning service, focused on service selection, pricing, and scheduling. | [Swiftmaids](https://nemati1988.github.io/portfolio/work/swiftmaids) |

### 03 · What I Do · `#capabilities`

**Layout.** Create a standalone services section below Selected Work. Use six equally weighted Kashi cards in a three-column desktop grid and a one-column mobile stack, with two columns where the content fits. Each card shows a Kashi icon, the service name, and its description. Keep the services visible without interaction. Add the product-type labels below the cards.

**Section intro.** I help teams clarify product problems, design usable interfaces, and turn design decisions into work that engineers can build.

| Service | Website copy |
| --- | --- |
| Product Design | Turn user needs and business goals into clear product flows that make complex tasks easier to complete. |
| UI & Interaction Design | Design accessible interfaces with clear hierarchy, thoughtful typography, and interactions that support the task. |
| Design Systems | Build reusable components, tokens, and documentation that help teams design and implement consistently. |
| UX Strategy & Research | Frame product questions, identify friction, map user journeys, and use available evidence to set direction. |
| Prototyping & Validation | Build interactive prototypes to communicate ideas and test flows when feedback or user access is available. |
| Developer Collaboration | Work with engineers on feasibility, states, and specifications to support a practical handoff. |

**Product types** — Mobile Applications · Dashboards · Design Systems · B2B Platforms · Landing Pages

### 04 · Design Systems · `#design-systems`

**Layout.** Adapt the reference’s full-width design-systems panel. Center the introduction, then use three evenly weighted cards with Kashi icons. Under the cards, show illustrative previews for tokens, components, and documentation in the initial build. Replace them with approved Figma assets when Amin supplies them. Link to the Tous detail page from this section. Keep before-and-after comparisons for documented examples.

**Heading.** Design Systems That Scale

**Section intro.** I build design systems that help teams keep mobile and web interfaces consistent and give engineers clear specifications for implementation.

| Pillar | Website copy |
| --- | --- |
| Foundations & Tokens | Define typography, semantic colors, and spacing across mobile products and desktop dashboards. |
| Component Architecture & Governance | Build reusable Figma components with clear variants, interaction states, and maintenance conventions. |
| Handoff & Documentation | Describe component behavior, edge cases, and usage so engineers can implement designs consistently. |

**Relevant work.** Mobile and frontend systems at Golrang System, design system leadership at Effect Studio / Objet Agency, a design system at Nikaro, and a UI kit and style guide at Roshdana.

### 05 · My Design Process & AI-Assisted Workflow · `#process`

**Layout.** Lead with the current portfolio’s five-step process as a numbered sequence. Place the four decision factors and the AI workflow below as supporting content. Stack the groups in reading order on mobile.

**Heading.** My Design Process

1. **Understand the Problem** — Gather context, requirements, and stakeholder input before framing the problem.
2. **Explore & Define** — Map journeys, compare directions, and agree on the scope and opportunities.
3. **Design & Prototype** — Design flows and interfaces, then prototype them using reusable patterns.
4. **Validate & Iterate** — Review against the goals and refine the design with the evidence and feedback available.
5. **Deliver & Improve** — Share specifications, collaborate with engineers, and use available outcomes to guide the next iteration.

**Subheading.** How I Make Design Decisions

| Decision factor | Website copy |
| --- | --- |
| User Needs | Make navigation clear, reduce cognitive load, and consider accessibility early. |
| Business Goals | Connect design decisions to goals such as conversion or operational efficiency. |
| Product Requirements | Organize information and flows around current needs and the product roadmap. |
| Technical Constraints | Account for feasibility, reusable components, and the details engineers need for handoff. |

**Subheading.** How I Use AI in Design

1. **Research & Synthesis** — Explore unfamiliar domains and organize notes from workflow and competitor reviews.
2. **Ideation & Edge Cases** — Generate alternative flows, draft microcopy, and identify scenarios to consider early.
3. **Design Review** — Evaluate options with UX heuristics, product judgment, and stakeholder input.

### 06 · UI Playground & Other Work · `#playground`

**Layout.** Use the reference’s asymmetric grid of large and small cards. Let the Negah and Roshdana previews occupy larger tiles when suitable imagery is available. Give each tile a category, title, and one short description. Use a sample cover for each tile in the first build and a redacted excerpt for the audit when available. Only tiles with a real destination receive a link and arrow.

| Project | Category | Card copy |
| --- | --- | --- |
| Negah Landing Page | Product Website | A product site introducing Negah’s AI-assisted industrial safety features. |
| Golrang System Office Website | Corporate Website | A website presenting the Mashhad office’s identity and services. |
| Nikaro Schools Landing Page | Education Website | A landing page that helps visitors explore school options. |
| Factory Notification App | Operational Tool | An industrial interface for viewing real-time safety and workflow alerts. |
| Roshdana Ecosystem | Platform Redesign | Interface redesigns for the main website, hiring platform, and internship portal. |
| Nikaro Usability Audit | UX Audit | A review that identifies usability issues and turns findings into tasks the product team can act on. |

**Additional professional work.** Preserve the earlier brief’s Negah HSE Dashboard, SalesPlus & Sales Manager Reporting Suite, GS Market, and NikaroPlus & Educational Ecosystem in a compact list below the Playground. Use the earlier source guide for descriptions and create links only where detail pages exist.

### 07 · About Amin · `#about`

**Layout.** Use a portrait card with the image slot on the left and biography on the right on desktop. Place the slot above the text on mobile. Use a custom **AN** monogram illustration in the first build and swap it for Amin’s portrait later. Below the bio, show the location, latest company, and specialties as compact facts. Link to the Experience section.

**Website copy**

> I’m Amin Nemati, a Product Designer based in Mashhad, Iran. I design enterprise and consumer products, including mobile apps, dashboards, and design systems. I use information architecture, user flows, and UI design to simplify complex tasks and work with engineers to carry those decisions into implementation.
>
> I care about the experience people have with a product and the value it delivers to the business. I use AI to explore a problem and generate ideas, then weigh user needs, product requirements, and technical constraints before deciding what to design.
>
> I studied Computer Software Engineering and interned in frontend development at Tookaps. At Roshdana, I also led education programs and supported junior designers. Those experiences inform how I work with engineering teams and explain design decisions.

| Fact | Website copy |
| --- | --- |
| Location | Mashhad, Iran |
| Latest company | Golrang System |
| Specialties | UI/UX · Design Systems · Figma · Prototyping |

### 08 · Experience & Credentials · `#experience`

**Layout.** Apply the reference’s credentials card style to a two-column section. Use a vertical timeline with rose markers in the first column and stacked skills, education, and certification cards in the second. Put the timeline first on mobile.

| Role | Organization | Dates |
| --- | --- | --- |
| Product Designer | Golrang System | Mar 2023 – Sep 2026 |
| Product Designer | Golrang Industrial Group | Aug 2026 |
| Director of Design System | Effect Studio / Objet Agency | Dec 2023 – Apr 2024 |
| User Interface Designer | Nikaro.ir | Nov 2022 – Jan 2023 |
| User Interface Designer | Roshdana | Apr 2022 – Oct 2022 |
| Head of Education Department | Roshdana | Jul 2020 – Mar 2022 |
| Graphic Designer | Roshdana | Nov 2019 – Jun 2020 |
| Frontend Developer Intern | Tookaps | Apr 2019 – Jun 2019 |

Group the three Roshdana roles under one timeline entry. Keep the two Golrang entries distinct. The current site supplies the Golrang System start date and the Roshdana role dates. The earlier guide supplies the separate Golrang Industrial Group and Tookaps entries.

- **Product & UX** — Information architecture, user flows, wireframing, interactive prototyping, UX audits, AI-assisted research, enterprise workflows, and e-commerce UX.
- **UI & Systems** — Design system architecture, component libraries, style guides, responsive web and mobile UI, and design tokens.
- **Technical & Collaboration** — Advanced Figma, developer handoff, HTML/CSS/JavaScript fundamentals, Agile, and cross-functional collaboration.
- **Education** — B.Sc. in Computer Software Engineering, Hashemi Nezhad University of Mashhad (2010–2012). Associate degree in Computer Software Engineering, Ferdows Institute of Higher Education (2006–2009).
- **Certifications** — Figma: Handing off to Developers, Figma for UX Design, Figma Essential Training: The Basics, and Roshdamoozi.
- **Languages** — Persian (native) and English (professional working proficiency).

### 09 · Contact & Footer · `#contact`

**Layout.** Echo the reference’s spacious closing call to action. Set the last phrase in rose italic serif and align a circular email arrow beside the headline. Use a thin divider before the footer. Group footer links under Portfolio, Contact, and Elsewhere.

**Headline.** Have a complex product to design? *Let’s talk.*

| Channel | Website content and action |
| --- | --- |
| Email | [amin.nemati3@gmail.com](mailto:amin.nemati3@gmail.com). Add **Copy Email** with an **Email copied** confirmation. |
| Phone | [+98 915 474 1924](tel:+989154741924). Include the current site’s [Telegram](https://t.me/amin_nemati) link. |
| Location | Mashhad, Razavi Khorasan, Iran. Confirm current work availability before adding a status badge. |
| Profiles | [LinkedIn](https://www.linkedin.com/in/amin-nemati) and [Portfolio Archive](https://nemati1988.github.io/portfolio/). Keep verified social profile destinations. |
| Resume | Use the same public PDF as the header and hero. |

## Sample Images and Replacement

Use local, original SVG illustrations or locally stored sample images with appropriate reuse rights. Create project-specific compositions with simple frames, shapes, and color accents that match the site. Use mock mobile screens for Me Time and My Babylon, a component board for Tous, a dashboard frame for DigiCarePro, and a browser frame for Swiftmaids. Use themed placeholders for the Playground and a monogram in the About portrait slot.

- Provide a sample cover for each project and three sample gallery slots per featured detail page. For the initial build, use a modest **Sample image** or **Illustrative preview** label where a visual could be mistaken for a real project screenshot.
- Keep image configuration in one place. Give each slot a stable ID and fields for its local path, alt text, aspect ratio, focal position if needed, and whether it is a sample. Keep filenames easy to identify, for example `me-time-cover.svg`, `tous-components.svg`, and `amin-portrait.svg`.
- Reserve a stable landscape aspect ratio for covers, use a consistent portrait frame, and set gallery dimensions per figure. Build animations around the frames so swapping a landscape sample for a differently cropped real asset does not change the layout or its trigger geometry.
- Amin can replace a local file or update the slot path and alt text. Remove the sample label when the asset is marked as original. Keep project descriptions and links independent of image availability.

## Case Study Pages

Build one page for each of the five featured projects. Reuse the homepage header, card styling, type hierarchy, and footer. Start with a breadcrumb, title, project metadata, and wide cover. Follow with a project overview and gallery. Include a **Back to Selected Work** link. If a gallery opens images at full size, use the existing accessible Kashi dialog pattern.

| Project | Public metadata | Overview and gallery direction |
| --- | --- | --- |
| Me Time Feature | 2026 · 2 weeks · Research, Strategy, UI Design · Concept, UI Design, Case Study | A concept for saved LinkedIn posts and articles. Explain how scheduling and reminders help people return to saved reading. Gallery slots for overview, schedule, and reminder flow. Link to the [published Dribbble case study](https://dribbble.com/shots/27572864-UX-UI-Case-Study-Me-Time-Feature). |
| Tous Design System | 2025 · 2 months · Research, Strategy, UI Design, Design System · Component Library, Design Tokens, Documentation | Describe the reusable components, tokens, and guidance that support consistency and handoff. Gallery slots for component library, tokens, and variants. |
| DigiCarePro | 2025 · 2 months · UX Research, UI Design · UI Design, Prototype | Describe the design goal of making clinical information easier to navigate and supporting patient-provider communication. Gallery slots for dashboard, patient detail, and analytics. |
| My Babylon | 2026 · 2 months · UX Research, UI Design · UI Design | Describe the mobile banking design for Tajikistan and its focus on making financial flows easier to follow. Gallery slots for app overview and two sample banking screens. |
| Swiftmaids | 2024 · 3 weeks · Research, Strategy, UI Design · UI Design, Handoff | Describe the booking design for residential and commercial cleaning, with clear service options, pricing, and scheduling. Gallery slots for homepage, booking, and service detail. Link to the [project website](https://swiftmaids.ca/). |

Expand a case study when supporting material is available. The longer structure is challenge and context, discovery, information architecture and flows, iterations, final UI, handoff, and documented outcomes. Distinguish design goals from measured results. Keep the gallery’s sample status clear until Amin provides project images.

## Ask Amin

Keep the chatbot secondary to the work and contact actions. Use a compact **Ask Amin** launcher and a Kashi panel with the same dark surfaces and rose accent. Suggested starter questions include **What kinds of products does Amin design?** and **What is Amin’s design system experience?**

Use English for the interface and its loading and error messages. Route requests through the server using the existing OpenRouter key in `.env` and the configured `google/gemma-4-26b-a4b-it:free` model. Use the approved portfolio text for the chatbot’s knowledge source, including the five featured projects, Amin’s biography, and the six services. If the content does not answer a question, show **That information is not available on this portfolio.**

## Ready-to-Build Checks

- Use English site copy and set `lang="en"` and `dir="ltr"`.
- Use one page-level heading, visible keyboard focus, labeled icon buttons, and descriptive alt text for portfolio images.
- Check narrow mobile, tablet, and desktop layouts. Keep card order, navigation, and contact actions usable at every width.
- Verify the current resume destination and the five local project routes. Confirm that every featured project and the About portrait slot have visible, clearly identified sample visuals in the first build.
- Confirm that all nine homepage sections, five featured projects, and six services are visible. Swap one sample image for a different aspect ratio and check that the card, crop, and motion still work.
