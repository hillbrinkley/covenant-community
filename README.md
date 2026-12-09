# Covenant Community Church

Angular app built for a small church in Martinsville, Va

## Live Site

https://covenantofsnowcreek.com/

## Development

Requires Node.js 22 or newer.

```bash
npm install
npm start        # dev server at http://localhost:4200/
npm run build    # production build in dist/covenant-community/browser/
```

Upload the contents of `dist/covenant-community/browser/` (including the `.htaccess` file) to the web host.

## Editing content

- **Statement of Faith:** `src/app/pages/home/beliefs.ts`. Each entry is one heading; each string in `paragraphs` is one paragraph.
- **Everything else on the page:** `src/app/pages/home/home.component.html`.
- **Copyright year:** updates on its own each January 1 (Eastern time).
