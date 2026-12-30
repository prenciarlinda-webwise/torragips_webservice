# Torra Gips

Website of Torra Gips (Next.js, Albanian and English) with the internal dashboard at
`/dashboard/`. The Django API behind the dashboard is in `backend/`; its production settings
are in `backend/PRODUCTION_CHECKLIST.md`.

## Build

```bash
npm ci
npm run build
npm start
```

Always build with `npm run build`. It first runs `scripts/check-env.mjs`, which stops the
build and names every required variable that is missing or malformed. Calling `next build`
directly skips that check and can ship a site without tracking or with forms that send
nothing.

## Required Variables

They are read when the site is built, so set them where the build runs: in the environment of
the build command, in the hosting panel, or in a `.env.local` file next to `package.json`
(ignored by git). After changing one, build again. `.env.example` lists the names.

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID, `GTM-` and capital letters and digits |
| `NEXT_PUBLIC_API_URL` | https address of the dashboard API, no slash at the end, not localhost |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | Site key of the Google reCAPTCHA v2 checkbox shown in both forms |

The secret key that belongs to the reCAPTCHA site key is set at Formspree, in the settings of
the form (custom reCAPTCHA). It never goes into this repository or into a variable here.

## Checks

```bash
npm test               # unit tests and the scan of the source
npm run typecheck      # the site, then the tests
npm run test:rendered  # after a build: the links and tags on the finished pages
```
