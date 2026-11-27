# Atul Pandey | Engineering Portfolio

A static portfolio covering full-stack engineering, AI integrations, cloud infrastructure, and marketing technology. It uses HTML, CSS, vanilla JavaScript, local SVG icons, and Google Fonts with system fallbacks.

## Preview locally

Open `index.html` in a browser. For an HTTP preview, run `python -m http.server 8000` from the repository root if you have Python installed, then open `http://localhost:8000`. There is no dependency installation or build step.

## Deploy to GitHub Pages

1. Commit and push the updated files to the branch you want to publish.
2. In the GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose that branch and **/(root)**, and save.
4. Open the URL shown in Pages after the deployment completes. Verify the portrait, navigation, and contact links there.

[GitHub Pages publishing documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Résumé and project links

The existing résumé predates the current Ramxora role. Add a current, public-safe PDF to `file/` and update the two résumé call-to-action links in `index.html` to its relative path with the `download` attribute. Update the CTA labels and replace the email request block when the PDF is available. Add public repository or demo links where you have permission to share them.

## Contact

The validated form prepares a draft in the visitor's email app. To accept submissions directly on a static host, configure a hosted form service to deliver to your inbox, use its public form endpoint in the form action, and replace the mailto submit handler in `script.js` with the provider's documented submission flow. Enable spam protection and test delivery using the provider's test mode or a message from your own account. Keep private API credentials on the service side.
