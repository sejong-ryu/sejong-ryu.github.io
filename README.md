# Sejong Ryu — Academic Website

A static website for GitHub Pages, built with HTML, CSS, and JavaScript. No build tools or package installation are needed.

## Local preview

Extract the archive and open `index.html` in a browser. Alternatively, run `python -m http.server 8000` in the extracted folder, then open http://localhost:8000.

## Deploy to GitHub Pages

1. Create a GitHub repository named `sejong-ryu.github.io`.
2. Upload all files and the assets folder from inside the extracted archive to the repository root.
3. Go to Settings → Pages and select Deploy from a branch.
4. Select the main branch and / (root), then click Save.
5. Once deployment is complete, visit https://sejong-ryu.github.io/.

The homepage URL in the CV will work once the site has been deployed at that address.

## Update the website

- `index.html`: profile, research interests, news, education, research experience, and teaching.
- `publications.html`: publication list; add verified Paper, Code, or Poster URLs as needed.
- `cv.html`: CV preview and download.
- `assets/SejongRyu_CV.pdf`: replace with the latest compiled English CV using the same filename.
- `assets/profile.webp`: profile photograph.
- `styles.css`: responsive layout and visual styling.
- `theme.js`: light and dark theme settings.

The incoming DSAIL affiliation is marked as expected. Update the affiliation and news after joining.
