# Israel Asidere portfolio

A plain HTML, CSS and JavaScript site. No build step, so Vercel serves it as it is.

## Folder layout

```
portfolio/
  index.html                 Home
  about.html                 About
  404.html                   Page not found
  vercel.json                Clean URLs (/about instead of /about.html)
  assets/
    favicon.png
    css/styles.css
    js/projects.js           All project text, tech lists and screenshot paths
    js/main.js               Renders the lists and project pages
  projects/
    index.html               Projects page
    rciept/index.html        Project page (same file in every project folder)
    claudia-smith/index.html
    open-event/index.html
    shopsphere/index.html
  images/
    me.jpg                   Optional photo for the About page
    rciept/                  cover.png, 01.png, 02.png ...
    claudia-smith/
    open-event/
    shopsphere/
```

## Editing content

Everything about the projects is in `assets/js/projects.js`. Lines marked `CHECK` need confirming.
Contact links are in the footer of each HTML page and on the home and about pages.

## Screenshots

Save them with the names listed in `projects.js`. Phone screenshots work best at their
original size; website screenshots look best at 1600 x 1000 or similar. Compress them
(e.g. squoosh.app) so each is under about 400 KB.

## Preview locally (PowerShell)

```powershell
cd path\to\portfolio
npx serve .
```

Then open http://localhost:3000. Opening the HTML files by double-clicking won't work,
because the site uses paths that start from the site root.

## Deploy to Vercel

Push the folder to a GitHub repo, then import it at vercel.com/new.
Framework preset: Other. Build command: leave empty. Output directory: leave empty.
