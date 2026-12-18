<div align="center">

# Comfy Cafe

## 🥐 🍩 👀 🍪 ☕️ 🥐 [Live Preview](https://andywhite.cv/Comfy-Cafe/) 🧁 🍩 👀 🍪 ☕️ 🧁

<img src="./src/assets/screenshot-1.png" width="800px">
<br></br>
<img src ="./src/assets/screenshot-2.png" width="800px">
<br></br>
<img src="./src/assets/screenshot-3.png" width="800px">

## Technologies Used 

<img src="https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E">
<img src="https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white">
<img src="https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white">
<img src="https://img.shields.io/badge/webpack-%238DD6F9.svg?style=for-the-badge&logo=webpack&logoColor=black">
<img src="https://img.shields.io/badge/NPM-%23CB3837.svg?style=for-the-badge&logo=npm&logoColor=white">
<img src="https://img.shields.io/badge/github%20pages-121013?style=for-the-badge&logo=github&logoColor=white">

</div>

### Local-time artwork

The full-width home banner, cropped tab icon and full footer badge change together
at 5 AM, noon and 6 PM in the visitor's local time. The static favicon and home
screen icons use the afternoon artwork. The WebP banners in `src/assets/paris`
are available at 768, 1280 and 1920 pixels wide.

[Compare the favicon variants](docs/favicon-preview.png). The site uses the closer crop.

Menu and Contact use `?page=menu` and `?page=contact` so links can be refreshed on GitHub Pages.

Run `npm test` for the clock checks, `npm run build` for a production build and
`npm run deploy` to build and publish to the gh-pages branch.

### Image loading

The HTML template selects a responsive preload before the deferred application starts.
Home preloads only the current period's banner, Menu preloads the first food photo,
and Contact preloads neither. If the opening menu item or time boundaries change,
update the preload in `src/template.html` too. Verify a cold load on each route
and check for duplicate requests in the Network panel.

Production serves fingerprinted assets through Cloudflare in front of GitHub Pages.
The observed browser cache lifetime is four hours. Any longer browser TTL should
apply only to content-hashed files under `/Comfy-Cafe/`, excluding HTML and
stable filenames such as the install icons.
