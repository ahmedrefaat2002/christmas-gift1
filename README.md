# A Christmas Story for Victoria

A small Three.js Christmas scene with animated snowfall, a decorated tree, photo frames, locally synthesized Christmas bells, and a personal letter.

## Run locally

The page uses JavaScript modules, so open it through a local web server rather than directly as a `file://` URL. For example:

```powershell
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Publish with GitHub Pages

Push the project files to a GitHub repository, then enable **Settings → Pages → Deploy from a branch** and select the branch and root folder containing `index.html`.

The Three.js modules and fonts load from external CDNs. The supplied photos are in `assets/`. The Christmas melody is generated in the browser with Web Audio and starts after the visitor's first click or tap because browsers restrict sound autoplay.
