# Covenant Community Church

Website for a small church in Martinsville, Va. Built with [Astro](https://astro.build): the page is plain HTML and CSS, with a few lines of JavaScript for the mobile menu and copyright year.

## Live Site

https://covenantofsnowcreek.com/

## Development

Requires Node.js 22.23 or newer.

```bash
npm install
npm run dev      # local site at http://localhost:4321/
npm run build    # production build in dist/
npm run check    # type-check the project
```

Deployed by Vercel: pushing to the main branch deploys the live site, and other branches get preview links. Build settings and response headers are in `vercel.json`.

## Editing content

| What | Where |
| --- | --- |
| Address, phone, email, service time, social links | `src/data/site.ts` |
| Statement of Faith | `src/data/beliefs.ts` (each string in `paragraphs` is one paragraph) |
| Page text (About Us, Our Pastor, etc.) | `src/pages/index.astro` |
| Photos | `src/assets/images/` (replace a file with the same name; sizes and formats are generated automatically) |
| Colors and spacing | top of `src/styles/global.css` |

Two things update on their own (Eastern time), with no edits or redeploys needed:

- The copyright year, each January 1.
- Pastor Tony's "years serving" in his bio, each August 20. The start date is `pastorStartDate` in `src/data/site.ts`.
