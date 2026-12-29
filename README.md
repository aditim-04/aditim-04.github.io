# Aditi Mishra — personal portfolio

A personal site built with Jekyll for GitHub Pages, laid out like a working archive: neutral off-white paper, charcoal ink and restrained warm greys. Display type is Fraunces, prose is Source Serif 4 and labels are Familjen Grotesk. All project diagrams are hand-authored inline SVG plates based on the documented methods in `_projects/`.

## Preview locally

```sh
bundle install
bundle exec jekyll serve --livereload
```

Open `http://localhost:4000`. This is a root-domain GitHub Pages site (`aditim-04.github.io`), so `_config.yml` uses an empty `baseurl`.

## Publishing

Push to `master`. The `.github/workflows/jekyll.yml` workflow builds with Jekyll and deploys to GitHub Pages when changes reach `master`, or can be run manually. In GitHub, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

## Pages

- `/` — homepage: introduction, horizontal index of the projects, a short about section, notes status and contact block
- `/work/` — filterable project index
- `/work/<slug>/` — individual project pages (generated from `_projects/`)
- `/about/` — background, research experience, working habits and tools
- `/notes/` — notes index; shows an empty state until posts exist
- `/contact/` — email, GitHub and location
- `/404.html` — custom not-found page

## Add a project

1. Copy one of the files in `_projects/` to `_projects/your-project-name.md`.
2. Set front matter fields: `order`, `title`, `subtitle`, `project_date`, `domain`, `categories`, `description`, `tools`, `plate`, `plate_caption`, `margin_note`, and optionally `repo`, `status`, `featured`, `stats`.
3. `categories` must use the filter labels: `AI / ML`, `Computer Vision`, `Federated Learning`, `Software / Systems`, `Creative Technology`.
4. `plate` selects a diagram from `_includes/plate.html` (`nir`, `feddrift`, `nexus`, `criticx`, `rfire`). Add a new case in `plate.html` and matching CSS tint rules for a new project, or supply real images if they exist.
5. Write the page body in Markdown below the front matter. Only quote metrics that are documented in project notes.

## Add a note/article

1. Create `_posts/YYYY-MM-DD-short-title.md` with `layout: note` (set by default), `title`, `description` and optional `categories` and `tags`.
2. The note layout is defined in `_layouts/note.html`; posts appear on `/notes/`.
3. `_drafts/example-note.md` shows the front matter format.

## Design notes

- Palette variables live at the top of `assets/css/style.css`. No gradients; no orange/terracotta tones.
- The mobile navigation, work-category filter and scroll reveals are handled in `assets/js/site.js`.
- Diagram styles are namespaced under `.plate-svg` / `.p-*` in `assets/css/style.css`.
