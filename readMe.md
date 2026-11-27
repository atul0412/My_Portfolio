# Atul Pandey | Engineering Portfolio

A static portfolio covering full-stack engineering, AI integrations, cloud infrastructure, and marketing technology. It uses HTML, CSS, vanilla JavaScript, local SVG icons, and Google Fonts with system fallbacks. GitHub Pages serves the site directly from the repository root; there are no dependencies or build step.

## Preview locally

Open `index.html` in a browser. For an HTTP preview, run `python -m http.server 8000` from the repository root if Python is installed, then open `http://localhost:8000`.

## Deploy to GitHub Pages

1. Commit and push the updated files to the branch you want to publish.
2. In the GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose that branch and **/(root)**, and save.
4. After publishing, check the live home page, portrait, section navigation, project links, and email actions.

[GitHub Pages publishing documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Résumé and project links

The résumé file currently in `file/` predates the current Ramxora role, so the site asks visitors to request the current résumé by email instead of offering an outdated download. Add a current public-safe file before changing those links to downloads. Add public repository or demo links only when they are available and approved for sharing.

## Contact

The contact form validates the fields and prepares an email draft in the visitor’s email app. It does not submit to a server. To accept submissions directly on a static host, configure a hosted form service and replace the mailto handler with its documented public endpoint flow. Keep private API credentials on the service side.
