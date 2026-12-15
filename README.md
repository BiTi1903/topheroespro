This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

## Community lineups

The player accounts, posts, hearts and scores at `/doi-hinh` use the server route `/api/lineups`. Player sessions are separate from the Firebase Auth accounts used by the admin studio.

- On Vercel, set the sensitive server environment variable `FIREBASE_SERVICE_ACCOUNT_JSON` to the complete JSON for a service account with Cloud Datastore User access to the project's Firestore database. Redeploy after changing it. On Google Cloud the server can also use Application Default Credentials.
- Keep `lineupMembers`, `lineupNames`, `lineupSessions`, `lineupAttempts` and `communityLineups` (including `reactions`) private to the server. Do not enable browser reads or writes for these collections. Firestore TTL on `expiresAt` can clean up expired sessions and login attempts.
- For local testing with a running Firestore emulator, start Next.js with `FIRESTORE_EMULATOR_HOST=127.0.0.1:8787 GCLOUD_PROJECT=demo-topheroes npm run dev`. The emulator uses its own temporary database.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
