# Open robot collective

The landing page for the Intuitive Computing Laboratory's open-source robots: [M](https://intuitivecomputing.github.io/M-robot/), [Lantern](https://intuitivecomputing.github.io/Lantern-robot/), and [Plant](https://intuitivecomputing.github.io/Plant-robot/).

Live at https://openrobotcollective.com/.

## Development

The site is plain HTML and CSS in `site/`, with no build step. To preview it:

```bash
python3 -m http.server 5177 --directory site
```

Then go to http://localhost:5177/.

## Deployment

Every push to `main` publishes `site/` to GitHub Pages (`.github/workflows/pages.yml`). The custom domain is set under Settings → Pages; the domain is registered on Spaceship.

## Adding a robot

Add a volume to the shelf in `site/index.html` and an entry to the collective bar. Then add the robot to `src/app/data/collective.ts` in the M and Lantern repos, so their bars list it too.
