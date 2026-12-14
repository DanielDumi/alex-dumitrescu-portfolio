# Alex Dumitrescu, AI video editor (portfolio)

This is a static site with no build step: `index.html`, `styles.css` and `script.js`, plus the media in `v/`, `img/` and `ads-full/`. It is about 75 MB, mostly video.

## Run it locally

    npx serve .

## Publish on Render

1. Put this folder in its own GitHub repository, with the folder as the repo root.
2. In Render, choose **New > Blueprint** and pick the repo. Render reads `render.yaml` and creates a static site called `alex-dumitrescu-portfolio`.
   - To set it up by hand instead, choose **New > Static Site**, leave the build command empty and set the publish directory to `.`.
3. After the first deploy, change `og:image` in `index.html` to the full URL, for example `https://alex-dumitrescu-portfolio.onrender.com/img/og.jpg`, then push again.

## What is where

- `v/`: web-size videos used on the page. The NexTrade ads are 720×1280, and the music videos are 720p.
- `ads-full/`: the full 1080×1920 delivery files. The "Download this version" link under the monitor points here.
- `img/`: video posters, the references, the before/after frames, the QC sheet and `og.jpg`.
