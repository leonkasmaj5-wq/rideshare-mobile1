This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## PWA and offline trip reading

The app exposes the public trip list at `/api/udhetimet` and provides an
offline-only reader at `/offline.html`. The service worker caches only that
reader, its icons, and the public trip-list response; private routes, sign-in,
and write requests are not cached. The cached list may be stale and cannot
confirm a seat request.

To check the PWA locally, open the app over `localhost`, visit it once while
online, then open `/offline.html`. In browser developer tools, verify that
`rideshare-public-v1` contains `/api/udhetimet`; switch the app tab to Offline
and reload `/`. The reader should show the saved list and its timestamp. Switch
back online and select **Rifresko listën** to request current data.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

Import the GitHub repository in Vercel and set the following environment
variables before deploying:

- `DATABASE_URL`: a valid Neon PostgreSQL connection string.
- `GITHUB_ID`: the OAuth client ID from the GitHub OAuth application.
- `GITHUB_SECRET`: the OAuth client secret from the GitHub OAuth application.
- `NEXTAUTH_URL`: the production URL, for example `https://your-project.vercel.app`.
- `NEXTAUTH_SECRET`: a long random secret.

Configure the GitHub OAuth callback URL as
`https://your-project.vercel.app/api/auth/callback/github`, then deploy with
the repository root set to `aplikacioni`.
