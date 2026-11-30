# Personal website

Plain HTML/CSS/JS, no build step. Works directly on GitHub Pages.

## Structure

```
index.html            Home: intro, news, publications, education
gallery.html          Photo gallery
assets/css/style.css  All styling (light + dark mode)
assets/js/gallery.js  List of gallery photos
assets/img/           Profile photo and publication teasers
photos/               Gallery photos
```

## Editing

- **Intro**: replace the "About Me" placeholder block in `index.html`.
- **Links**: search `TODO` in `index.html` (Google Scholar URL, GitHub, CV, UIUC degree).
- **CV**: put your PDF at `assets/cv.pdf`.
- **Publication teasers**: replace `<div class="pub-thumb">Add teaser image</div>` with
  `<div class="pub-thumb"><img src="assets/img/instantedit.jpg" alt=""></div>`.
- **Gallery**: copy photos into `photos/`, then add entries to `PHOTOS` in `assets/js/gallery.js`:
  ```js
  { src: "photos/pittsburgh.jpg", caption: "Pittsburgh, 2026" },
  ```
  Resize large camera photos first to keep the site fast, e.g. on macOS:
  `sips -Z 1600 photos/*.jpg`

## Preview locally

```
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Deploy to GitHub Pages

1. Create a repo named `<your-username>.github.io` on GitHub.
2. Push this folder:
   ```
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**, set source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. The site will be live at `https://<your-username>.github.io` within a minute or two.
