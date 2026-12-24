# JIGSAWYE

A Next.js site built with Fumadocs. It supports Traditional Chinese (`zh-TW`) and English (`en`).

## Development

Install [Bun](https://bun.com) 1.5. The type check, the linter, and the formatter are Bun commands.

```bash
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000).

## Languages

| Content  | Traditional Chinese | English           |
| -------- | ------------------- | ----------------- |
| Home     | `/`                 | `/en`             |
| About    | `/about`            | `/en/about`       |
| Projects | `/projects`         | `/en/projects`    |
| Blog     | `/blog`             | `/en/blog`        |
| Article  | `/blog/{slug}`      | `/en/blog/{slug}` |

The home introduction stays in English for both languages. On About and Projects, the headings, the introduction, the names and the job titles stay in English, and the details of each entry follow the selected language. Navigation and the blog follow the selected language.

All pages share one dark layout with the crescent scene (`app/[lang]/(crescent)`): Home, About, Projects, the blog list and the articles. The 404 page uses the same layout. The site has one fixed dark theme. Articles render the MDX content with Fumadocs components.

The Fumadocs language menu keeps the current page and stores the selected language in an `FD_LOCALE` cookie.

Configure languages in `lib/i18n.ts`. Keep interface text in `lib/messages.ts`. Keep the experience entries in `lib/experience.en.ts` and `lib/experience.zh-TW.ts`, with the same entries in the same order. The About page shows the English company and role for both languages. Keep the project text for both languages in `lib/projects.ts`.

Keep Chinese articles in `content/blog/{slug}.mdx`. Add each English translation as `{slug}.en.mdx`, with the same publication date and code examples.

Missing translations do not fall back to another language. Each page includes language alternates and a localized OG image.

## Validation

```bash
bun run types:check
bun run lint
bun run format:check
bun run check:i18n
bun run build
bun run check:build
```

`check:i18n` checks routing, language preferences, translation coverage, and article examples.

`check:build` checks generated pages, language alternates, and WebP OG images.

With Orca and the development server running, check language switching in a browser:

```bash
bun run check:browser
```

This check catches React script warnings during language changes. It also checks theme initialization and URL parameters.

Language changes load a new document so the theme initialization script can run correctly.

## Production

```bash
bun run build
bun run start
```

Run a Next.js server to support the language proxy. Static file hosting does not run this proxy.
