# sienaguerrero-art

Source for [sienaguerrero.art](https://sienaguerrero.art), an index of collections styled as a museum website from around 2000. Each collection lives on its own subdomain. The first is [pottery.sienaguerrero.art](https://pottery.sienaguerrero.art).

Plain HTML and CSS in `site/`, no build.

## Look

The page uses [y2k-ui](https://github.com/sienaguerrero/y2k-ui), pinned in `y2k-ui.lock`. `script/fetch-y2k` copies that release's `y2k.css` and `y2k.js` into `site/`. Pass a tag to move to another release. The catalog card and its drawer are this site's own styles, in `site/style.css`.

## Running it

```bash
python3 -m http.server 4322 --bind 127.0.0.1 --directory /Users/sienaguerrero/Github/sienaguerrero-art/site
```

Then open http://127.0.0.1:4322.

To have the page update each time you save HTML, CSS or JavaScript, use Vite instead. It needs Node, and a connection the first time; after that, add `--offline` after `npx` to run it without one.

```bash
npx vite@8 /Users/sienaguerrero/Github/sienaguerrero-art/site --port 4322
```

## Adding a collection

In `site/index.html`:

1. Add a `y2k-tree-file` item under Galleries.
2. Add a card for it in the drawer.
3. Update the counts in the status bar.

The pottery card's date range, work count, and the LCD counter are typed by hand. Update them when pieces are added.

## Deploying

Pushing to `main` deploys `site/` to GitHub Pages through `.github/workflows/pages.yml`. The custom domain is set in the repo's Pages settings.
