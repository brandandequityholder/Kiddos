# kiddossummercamp.com

React + Vite site for Kiddos Summer Camp, content in Sanity (project `mpky4rym`, dataset `production`),
deployed on Vercel.

```bash
npm install --legacy-peer-deps
npm run dev          # site → http://localhost:5173
npm run studio       # Sanity Studio → http://localhost:3333/studio
npm run build        # site → dist/, Studio → dist/studio
npm run build:site   # site only
```

## Editing content

The Studio lives in `/studio` and is served by the site at **www.kiddossummercamp.com/studio**.
Sign in with your Sanity account. Everything on the site is editable there:

| Studio section | Page |
|---|---|
| Home · Benefit Cards · The Kiddos Way · Our Team · Schedule & Activities · Rates & Enrollment · Parent & Guardian Info · FAQ's · Contact | the pages |
| Announcement Bar · Navigation · Footer · "One Click Away" CTA · "Anything Else?" block | shared pieces |

Inline markup in text fields: `<br>` line break, `<green>…</green>`, `<yellow>…</yellow>`, `<strong>…</strong>`.

Fields marked "Leave empty to keep: …" are optional — the site shows the quoted default until you type
something. **Benefit Cards** and **Navigation** open pre-filled with the current copy; click **Publish**
once to save them.

## Deploy

Vercel builds with `npm run build`; `vercel.json` serves the Studio at `/studio` and routes everything else
to the single-page app.
