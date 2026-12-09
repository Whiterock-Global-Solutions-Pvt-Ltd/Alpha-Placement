# Alpha Placement website (Next.js)

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Production: `npm run build` then `npm start`.

## Where things are

| What | File |
|---|---|
| Page order | `app/page.tsx` |
| Title, description, fonts | `app/layout.tsx` |
| Styles | `app/globals.css` |
| Job listings (examples, replace before publishing) | `data/jobs.ts` |
| Each section | `components/` |
| Logo and photos | `public/assets/` |

Photos are free Unsplash photos. To change one, save a new image over the file with the same name in `public/assets/images/photos/`.

The contact form is front-end only. Connect it to a backend or form service before going live (`components/Contact.tsx`).
