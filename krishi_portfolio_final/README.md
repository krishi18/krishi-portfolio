# Krishi Thiruppathi — Personal Portfolio

A responsive static portfolio built with HTML, CSS, and vanilla JavaScript. The site includes your supplied portrait, project links, a short career narrative, technical areas, field notes, and a local portfolio Q&A.

## Preview locally

Open `index.html` in a browser, or run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Personal details

- Contact email is set to `krishithiruppathi@gmail.com` in the header and contact section.
- The hero portrait is the exact image supplied by Krishi, copied without retouching or re-encoding to `assets/krishi-portrait.webp`. The browser uses CSS sizing only to fit the layout.

## Publish with GitHub Pages

1. Create a public repository, for example `krishi-portfolio`.
2. Upload the contents of this folder to the repository root, so `index.html` is at the root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. GitHub Pages will show the published URL after deployment.

## Before publishing

Review the role titles, project descriptions, metrics, internship summaries, and public links for accuracy. Keep confidential internship details out of the public site unless you have permission to share them.

## Notes

- The “Ask the Portfolio” feature uses local, rule-based search over the page content. It does not call an external LLM or send visitor questions to a server.
- Field Notes are manually maintained in `index.html`; update them as projects progress.
- The current focus date label is set in `script.js`.
- Google Fonts are loaded externally, with local system fallbacks.
