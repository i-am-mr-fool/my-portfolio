# Md. Nahid Islam — Portfolio Website

A responsive, single-page portfolio website inspired by the supplied reference image.

## Run locally
Just open `index.html` in a browser. No build tools or dependencies are required.

## Add your logo
1. Put your logo file in `assets/` (for example `logo.png`).
2. In `index.html`, find the `.brand` link and replace the `NS` text with:
   `<img src="assets/logo.png" alt="Nahid logo">`
3. Add this to `style.css`:
   `.brand img { max-width: 110px; max-height: 48px; object-fit: contain; }`

## Add your portrait
Put your photo at `assets/portrait.png`. Then in `style.css`, add:
`.portrait-placeholder { background: url("assets/portrait.png") center top / cover no-repeat; }`
and hide the placeholder labels:
`.portrait-initials, .portrait-caption { display:none; }`

## Customize projects
Edit the sample project cards in `index.html`. Replace the art blocks with video thumbnails or embed links as needed.

## Deploy on GitHub Pages
1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for the Pages URL to appear.

The theme toggle, section navigation, animated glass navigation slider, mobile menu, scroll progress, scroll-reactive logo scale, and email links are functional. The contact action opens the visitor's email application.
