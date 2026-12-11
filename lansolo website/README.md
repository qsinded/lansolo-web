# LAN SOLO TECH — landing page (Vercel version)

This folder is the static version of the page. It has no server, no database
and no API. Vite builds plain HTML, CSS, JavaScript and the photos into `dist`.

## Run it on your computer

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # writes dist/
```

## Put it on GitHub, then on Vercel

1. Unzip this folder.
2. Put the files at the top level of your GitHub repository. Do not upload
   `node_modules`, `dist` or `bun.lock`; they are not needed.
3. In Vercel, choose **Add New → Project** and import that repository.
4. Vercel detects Vite. Keep these values:
   - Framework Preset: **Vite**
   - Build Command: **npm run build**
   - Output Directory: **dist**
5. Click **Deploy**. The page is live on the `.vercel.app` link.
6. Add your own domain in **Settings → Domains** if you want one.

`vercel.json` already holds the same build command and output folder.

## Edit it

- `src/content.ts` holds every word, link, number and photo path. Start there.
- `src/sections/*` are the page sections. `src/App.tsx` stacks them.
- `src/styles.css` holds the colours, type and layout rules.
- `public/work/*.jpg` are the install photos. Keep the same file names when you
  replace them.

## What is different from the Cloudflare version

- No `src/worker/index.ts`, no Hono, no Wrangler, no `deploy.json`.
- The page has no form. The contact block uses the phone number and the
  Facebook page, so the old `/api/subscribe` route is not part of this build.
