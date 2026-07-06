# Jinti Barman — Personal Academic Website

A clean, minimal, single-page academic website built with plain HTML, CSS and
JavaScript. No frameworks, no build step — ready for GitHub Pages.

## Project structure

```
.
├── index.html            # All page content (edit this to change text)
├── style.css             # All styling (light + dark themes)
├── script.js             # Theme toggle, nav, publication search, etc.
├── README.md             # This file
└── assets/
    ├── cv/
    │   └── CV_Jinti_Barman.pdf   # Your CV (linked from the buttons)
    └── img/
        ├── favicon.svg           # Favicon placeholder (initials "JB")
        └── profile.svg           # Profile photo placeholder
```

---

## 1. Deploying to GitHub Pages

### Create the repository

For a **user site** at `https://stardustjinti.github.io/`:

1. Sign in to GitHub as `stardustjinti`.
2. Click **New repository**.
3. Name it exactly **`stardustjinti.github.io`**.
4. Keep it **Public**, do not add a README (you already have one), and click
   **Create repository**.

(For a project site instead — e.g. `https://stardustjinti.github.io/website/` —
name the repository anything you like, e.g. `website`.)

### Upload the files

**Option A — web interface (no git required):**

1. Open the new repository page.
2. Click **uploading an existing file** (or **Add file → Upload files**).
3. Drag in `index.html`, `style.css`, `script.js`, `README.md` and the whole
   `assets` folder.
4. Click **Commit changes**.

**Option B — command line:**

```bash
cd path/to/this/folder
git init
git add .
git commit -m "Initial version of personal website"
git branch -M main
git remote add origin https://github.com/stardustjinti/stardustjinti.github.io.git
git push -u origin main
```

### Enable GitHub Pages

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then **Save**.
4. Wait a minute or two. Your site appears at
   `https://stardustjinti.github.io/`
   (for a user-site repository, Pages is often enabled automatically).

### Custom domain (optional)

1. Buy a domain (e.g. `jintibarman.com`) from any registrar.
2. In **Settings → Pages → Custom domain**, enter the domain and save.
   GitHub creates a `CNAME` file in the repository.
3. At your registrar's DNS settings:
   - For an apex domain (`jintibarman.com`), add **A records** pointing to
     GitHub Pages' IP addresses (listed in GitHub's official Pages
     documentation — check there for the current values).
   - For a subdomain (`www.jintibarman.com`), add a **CNAME record** pointing
     to `stardustjinti.github.io`.
4. Back in Settings → Pages, tick **Enforce HTTPS** once the certificate is
   issued (this can take up to a day).

---

## 2. Updating the website

Any change is just: edit the file → commit → push (or re-upload via the web
interface). GitHub Pages redeploys automatically within a minute or two.

### Replace the profile photo

1. Add your photo as `assets/img/profile.jpg` (a portrait around
   600 × 750 px works well; keep it under ~300 KB).
2. In `index.html`, find the hero section and change:

```html
<img src="assets/img/profile.svg" alt="Portrait of Jinti Barman" width="280" height="340">
```

to

```html
<img src="assets/img/profile.jpg" alt="Portrait of Jinti Barman" width="280" height="340">
```

### Update the CV

Replace `assets/cv/CV_Jinti_Barman.pdf` with the new PDF **using the same
filename** — nothing else needs to change. (If you use a different filename,
update the three links in `index.html`: the hero "Download CV" button, the CV
section, and the footer.)

### Add a publication

In `index.html`, find `<ol class="pub-list" id="pubList" reversed>` and copy
one `<li class="pub">` block to the **top** of the list (newest first):

```html
<li class="pub reveal" data-type="journal">   <!-- or data-type="proceedings" -->
  <span class="pub__tag">Journal</span>
  <p><strong>J. Barman</strong>, Coauthor A. and Coauthor B. (2026),
  "Title of the paper,"
  <em>Journal Name</em> <strong>Vol</strong>, page.
  <a href="https://doi.org/..." target="_blank" rel="noopener">DOI:...</a></p>
</li>
```

The filter buttons and search box pick up new entries automatically — the
`data-type` attribute controls which filter matches.

### Update profile links (Scholar, ORCID, ResearchGate)

The hero buttons currently point to the generic homepages of Google Scholar,
ORCID and ResearchGate (**TODO**). Search `index.html` for these `href`s in
the `hero__actions` block and replace them with your own profile URLs, e.g.
`https://orcid.org/0000-0000-0000-0000`. Also update the Google Scholar link
in the Contact section.

### Edit each section

Everything lives in `index.html`, one `<section>` per topic, in this order:
hero (`#home`), `#about`, `#research`, `#education`, `#experience`,
`#publications`, `#talks`, `#teaching`, `#awards`, `#software`, `#skills`,
`#activities`, `#cv`, `#contact`. Each section is marked with a banner
comment like `<!-- ==== ABOUT ==== -->`.

- **Talks:** copy an `<li class="entry entry--compact">` block.
- **Awards / Education / Teaching:** copy an `<li class="entry">` block.
- **Research cards / Software cards:** copy an `<article class="card">` block.
- **Skills:** add `<li>Name</li>` inside the relevant `<ul class="badges">`.
- **Timeline:** copy an `<li class="timeline__item">` block.
- **Colors and fonts:** all design tokens are CSS variables at the top of
  `style.css` (`:root` for light mode, `[data-theme="dark"]` for dark mode).

### Contact form

The form is front-end only: it opens the visitor's email client via a
`mailto:` link addressed to `jinti.barman@physics.uu.se` (set in `script.js`,
section 8). No data is sent to or stored by the site. If you later want a
real backend, services like Formspree can be dropped in by changing the
`<form>` action.

---

## 3. Features included

- Sticky navigation with smooth scrolling and active-section highlighting
- Dark/light mode toggle (remembers the visitor's choice; follows the OS by default)
- Responsive mobile menu
- Scroll-reveal animations (disabled automatically for users who prefer reduced motion)
- Animated research timeline
- Publication filtering (journal vs. proceedings) and live search
- Copy-email button with confirmation toast
- Scroll-to-top button
- Semantic HTML, SEO metadata, Open Graph tags, and Schema.org structured data
- No external dependencies except Google Fonts

## License

Content © Jinti Barman. Code may be reused freely.
