# Personal Website Prerequisites

## Kashi Design System 2.0

Use the official Kashi **2.0.0** npm release as the portfolio’s design-system baseline. Use the React package for components, the CSS package for the global styles and tokens, and the icons package for the portfolio’s icons. Kashi’s installation guide covers React 18 and 19 and Next.js, Vite, and Remix.

### Install or upgrade in the project directory

Run this command from the app directory that contains `package.json`. The exact pins make the first v2 build reproducible.

```bash
npm install --save-exact @kashi-ui/react@2.0.0 @kashi-ui/css@2.0.0 @kashi-ui/icons@2.0.0
```

If an existing implementation directly uses other `@kashi-ui/*` packages, align those packages to the same v2 release. The CSS package brings in tokens as a dependency. Add `@kashi-ui/tokens@2.0.0` as a direct dependency if the app imports an API such as `createTheme()`.

### Set up the app root

Import `@kashi-ui/css` once in the root of the app. For Next.js App Router, the relevant setup in `app/layout.tsx` looks like this. Retain any existing app metadata, fonts, and providers. For a different React setup, apply the same document attributes to its HTML shell and wrap the React tree in the provider.

```tsx
import type { ReactNode } from "react";
import { KashiProvider } from "@kashi-ui/react";
import "@kashi-ui/css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="dark">
      <body>
        <KashiProvider locale="en">{children}</KashiProvider>
      </body>
    </html>
  );
}
```

The HTML attributes set the document language and direction. `KashiProvider` localizes Kashi’s own interface strings. Write the site content and chatbot interface in English.

### Apply the v2 components, tokens, and motion

- Use Kashi’s v2 components for controls, cards, dialogs, and other matching UI. Import only the icons the portfolio needs, using named React exports from `@kashi-ui/icons/react`.
- Use the dark theme as the default. Set the portfolio’s rose accent through its theme overrides. Use `--k-radius-control` for interactive controls, `--k-radius-surface` for panels and cards, and `--k-border-control` for control borders where applicable. Check text contrast after customizing the accent.
- The official migration guide describes v2 as a visual redesign with flatter controls, updated corner radii, and built-in component feedback. When upgrading existing UI, review older overrides for shadows, borders, and radii against the new defaults.
- Use Kashi’s built-in feedback for component states. Use the separate portfolio motion specification for page scroll and parallax. Give each animated property one owner. When both systems affect the same UI, put the scroll transform on a wrapper or media layer and keep Kashi’s interaction on the control itself. Honor reduced motion in both.

### Verify the setup

```bash
npm ls @kashi-ui/react @kashi-ui/css @kashi-ui/icons @kashi-ui/tokens
npm run build
```

Confirm that the installed Kashi packages resolve to the intended v2 release. Run the app’s build script and preview a button, a card, an icon, and a dialog. Check English labels, left-to-right layout, keyboard focus, and reduced motion.

### Official references

- [Kashi repository](https://github.com/Sepantapouya/Kashi) and [version tags](https://github.com/Sepantapouya/Kashi/tags)
- [Installation](https://kashi.sepantapouya.com/docs/installation/) and [migration to v2](https://kashi.sepantapouya.com/docs/migration/)
- [English locale](https://kashi.sepantapouya.com/docs/i18n/), [icons](https://kashi.sepantapouya.com/docs/icons/usage/), [theming](https://kashi.sepantapouya.com/docs/theming/), and [component motion](https://kashi.sepantapouya.com/docs/motion/)

## OpenRouter Chatbot

Use the existing OpenRouter API key from the project’s `.env` file. Set the chatbot’s model to this exact free OpenRouter model ID.

```env
OPENROUTER_MODEL=google/gemma-4-26b-a4b-it:free
```

Send OpenRouter requests from the server and keep the API key server-side. Exclude `.env` from version control.

## Website Language

Use English for all website content, navigation, and chatbot interface text. Set the document language to `en` and the text direction to `ltr`.
