# Dr Gary B. Smith — academic website

A responsive, single-page academic profile built with plain HTML, CSS and a small amount of vanilla JavaScript. It is designed for GitHub Pages and requires no framework, build process, package manager or external runtime dependency.

## Preview locally

Open `index.html` in a browser. For a local web server, run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Replace the photographs

The site currently uses clearly labelled SVG illustrations as image placeholders. Add your own JPG or WebP photographs to `assets/images/`, then update the corresponding `src` attributes in `index.html`:

- Main speaking photograph: `assets/images/speaking-placeholder.svg`
- About / research visit photograph: `assets/images/conference-placeholder.svg`
- Talk / conference photograph: `assets/images/talk-placeholder.svg`

Suggested image sizes: at least 1200 px tall for the hero image; at least 1400 px wide for landscape photographs. Use real photographs from academic events, and add accurate captions identifying the event, institution and year.

## CV print / save

The `Print / save CV` button opens the browser print dialogue and formats a compact CV summary. Choose **Save as PDF** in the print dialogue to create a downloadable PDF. Update the CV summary near the end of `index.html` whenever your education, appointments, publications or talks change.

## English / Chinese language switch

The top-right language control switches the page between the English and Chinese text included in the HTML. Edit the two language spans together when updating any content.

## Before publication

1. Replace the three image placeholders with your own photographs, with captions and appropriate image descriptions.
2. Add the exact public URLs for your Zhejiang University profile, ORCID, Google Scholar and LinkedIn. A comment in `index.html` identifies the insertion point; do not guess profile URLs.
3. Confirm the public email address and institutional title.
4. Check the publication details and links. The newly published *The Critical Political Economy of Anti-AI* article is linked by DOI; the argumentative-injustice paper and empirical LLM recommendation project are identified as work in progress.
5. Review the Chinese wording, especially specialised philosophical terminology, before publication.
6. Replace the footer's last-updated month when you next revise the site.

## Publish with GitHub Pages

1. Create a GitHub repository for the website. For a user site, name it `YOUR-USERNAME.github.io`.
2. Upload the **contents** of this folder to the repository root (so `index.html` is at the root).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then select the `main` branch and `/ (root)`.
5. Save. GitHub Pages will publish the site at your GitHub Pages address.
6. To use a custom domain, enter it under **Settings → Pages → Custom domain** and follow GitHub's DNS instructions. GitHub may ask you to add a `CNAME` file.

## Files

- `index.html` — all page content, metadata and print CV summary
- `style.css` — visual design, responsive layout, accessibility and print styles
- `script.js` — language toggle and print action
- `assets/favicon.svg` — site icon
- `assets/images/` — replaceable image placeholders
