# Comfy Cafe

A Paris café website built with vanilla JavaScript, CSS and Webpack. Browse pastries and drinks, check ingredients and prices, or find the café’s hours and location.

[Visit Comfy Cafe](https://andywhite.cv/Comfy-Cafe/) · [Compare the three scenes in the case study](https://andywhite.cv/projects/comfy-cafe.html#daylight)

![Comfy Cafe at twilight, with the terrace lit up beside the Seine](docs/screenshots/twilight.webp)

## Morning, afternoon and twilight

The banner, browser tab icon and footer logo change automatically based on your local time. Select a screenshot below to see the full-size image.

| Morning · 5 am to noon | Afternoon · noon to 6 pm | Twilight · 6 pm to 5 am |
| :---: | :---: | :---: |
| [![Sunlit terrace](docs/screenshots/morning.webp)](docs/screenshots/morning.webp) | [![Golden light on the river](docs/screenshots/afternoon.webp)](docs/screenshots/afternoon.webp) | [![Lanterns beside the Seine](docs/screenshots/twilight.webp)](docs/screenshots/twilight.webp) |
| ![Morning badge](src/assets/paris/morning.png) | ![Afternoon badge](src/assets/paris/afternoon.png) | ![Twilight badge](src/assets/paris/evening.png) |

## Browse the menu

Select a dish to see a larger photo, its ingredients, price and calories. Use the left and right arrow keys to browse nearby items and Escape to return to the menu.

| [Menu](https://andywhite.cv/Comfy-Cafe/?page=menu) | Croissant details | [Contact](https://andywhite.cv/Comfy-Cafe/?page=contact) |
| :---: | :---: | :---: |
| [![Pastry cards with prices and ingredients](docs/screenshots/menu.webp)](docs/screenshots/menu.webp) | [![Croissant detail view with previous and next controls](docs/screenshots/menu-modal.webp)](docs/screenshots/menu-modal.webp) | [![Opening hours, address and map](docs/screenshots/contact.webp)](docs/screenshots/contact.webp) |

## Run locally

The site targets modern browsers and uses native JavaScript without a polyfill bundle.

Install Node.js 22.15 or newer and npm, then run these commands from the repository root.

```sh
npm ci
npm run dev
```

- `npm test` checks the local-time boundaries.
- `npm run build` creates the production site in `dist/`.
- `npm run deploy` builds and publishes to the `gh-pages` branch.

## Image loading and navigation

The [HTML template](src/template.html) starts the first image request before the application bundle runs. Home preloads only the current scene, choosing from 768, 1280 and 1920 pixel WebP images. Menu prioritizes the first food photo. Contact loads neither. The screenshots in this README live outside the production assets.

If the opening menu item or time boundaries change, update the template preload too. Verify a cold load on each route and check the Network panel for duplicate requests.

Menu and Contact use `?page=menu` and `?page=contact` so visitors can refresh or share either view on GitHub Pages.

Cloudflare serves the site in front of GitHub Pages. The observed browser cache lifetime is four hours. Apply longer cache lifetimes only to content-hashed files under `/Comfy-Cafe/`, excluding HTML and stable filenames such as the install icons.
