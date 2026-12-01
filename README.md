# Savio Xavier — Portfolio

A React + TypeScript + Vite + Tailwind CSS portfolio with Motion animations and an EmailJS enquiry form.

## Install and run
Requires Node.js 18+ (https://nodejs.org).
```bash
npm install          # install dependencies
npm run dev          # start at http://localhost:5173
npm run build        # type-check and build into dist/
npm run preview      # preview the production build
```

## Edit your content (all in `src/data/`)
| File | What it controls |
|---|---|
| `personal.ts` | name, email, location, GitHub, **LinkedIn**, intro text, stats |
| `projects.ts` | projects: title, tech, `image`, `liveUrl`, `repoUrl` |
| `skills.ts`, `experience.ts`, `services.ts` | those sections |

- **Email:** change `email` in `personal.ts`. It updates everywhere.
- **LinkedIn:** paste your real URL into `linkedin` in `personal.ts`. While empty, the link is hidden.
- **Add a project:** copy one object in `projects.ts`, give it a new `id`.
- **Screenshots:** save a JPG in `public/images/projects/` (e.g. `ilfk.jpg`, 1600×1000 works well) using the file names in `projects.ts`. Missing files show an elegant placeholder.
- **Portrait:** save `public/images/savio.jpg` (4:5 ratio).
- **Colours / fonts:** `tailwind.config.js` (colours, font families) and the Google Fonts link in `index.html`.

## Enquiry form (EmailJS)
1. Create a free account at https://www.emailjs.com and add an email service (Gmail).
2. Create a template with **To email** = `{{to_email}}` (or fixed `saviox813@gmail.com`), **Reply-To** = `{{reply_to}}`, and variables: `from_name`, `from_email`, `company`, `project_type`, `budget`, `message`.
3. Copy `.env.example` to `.env` and fill in the Service ID, Template ID and Public Key:
```bash
cp .env.example .env
```
4. Restart `npm run dev`. On your host, set the same three `VITE_EMAILJS_*` variables.

The EmailJS public key is designed to be public; keep your private key out of the project. Enable domain restrictions in the EmailJS dashboard. Without these settings, the form shows a clear "not sent" message with a `mailto:` fallback. It reports success only when EmailJS confirms.

## Deployment
Netlify or Vercel: push to GitHub, import the repository, build command `npm run build`, output `dist`, add the three environment variables.

## Connecting savioxavier.de
1. Buy or open the domain at your registrar.
2. In Netlify/Vercel: Domain settings → Add `savioxavier.de` and `www.savioxavier.de`.
3. At your registrar add the DNS records the host shows (usually an `A` record for the root and a `CNAME` for `www`).
4. Wait for DNS (minutes to a few hours); HTTPS is enabled automatically.
