# Marienhof Menu

A mobile-friendly weekly lunch menu for Restaurant Marienhof in Vienna. The app downloads the restaurant’s weekly PDF, extracts the Monday–Friday dishes and prices, and highlights the current weekday. It includes dark mode, a phone link, and manual menu refresh.

The menu is available at `/` and `/marie`. No database, file uploads, or application secrets are required.

## Development

Use Node.js 22 and pnpm 8.15.9 (pinned in `package.json`).

```sh
pnpm install
pnpm dev
```

## Checks

```sh
pnpm exec vitest run
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```

## Menu source and failures

The menu comes from https://www.restaurant-marienhof.at/pdf/wochenmenue.pdf.
`utils/marien-menu.ts` checks the HTTP status, PDF signature, and parsed week before rendering. Downloads time out after 15 seconds. If the restaurant is unavailable or changes its PDF layout, the page displays a retry button, the original PDF link, and the restaurant phone number.

The parser repairs letter-spaced text using the PDF’s wider gaps between words before collapsing whitespace. It preserves the original wording, punctuation, and prices.

Next.js caches the menu for minutes. The Regenerate button invalidates the `marie` cache tag via `/api/revalidate`.

## Deployment

The existing Vercel project is `marienhof-menu`. Build with `pnpm build`; no Prisma generation or database configuration is needed.
