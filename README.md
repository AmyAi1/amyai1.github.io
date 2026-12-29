# Amy Ai

[Visit my portfolio](https://amyai1.github.io/)

My personal website brings together computer science projects, competitive fencing, experience, travel photography and art. The compiled scripts and styles are included for static hosting.

## Edit the site

| File or folder | What to edit |
| --- | --- |
| `index.html` | Page copy, navigation, social links, project descriptions, gallery images and video |
| `style.css` | Colours, typography, layout, responsive styles and animation |
| `script.js` | Menu, day and night themes, section tracking, galleries and fencing drill |
| `assets/icons/` | Pixel artwork for headings and inventory |
| `assets/images/` | Landscape, video poster and the travel and fencing photo folders |
| `assets/videos/meridian.mp4` | Personal Finance Tracker walkthrough |

To replace a photo, keep the same filename and update its alt text in `index.html`. To add a slide, copy an image element in the appropriate `.photos` container and change its path and alt text. The gallery counts the images automatically.

## Preview

Open `index.html` in a browser with the other files and folders alongside it. The site uses Google Fonts for DM Sans and falls back to local fonts when offline.

## Publish

Keep `index.html`, `style.css`, `script.js`, `headline.js`, `headline.css` and `assets/` at the root of the `main` branch. GitHub Pages publishes from `main` and `/ (root)`. File names and capitalization must match the references in the HTML.

## Animated greeting

Edit the greeting in index.html, keeping the name inside em. The React Bits TextType component and GSAP are bundled locally in headline.js and headline.css. To rebuild after changing the component, run npm ci and npm run build inside the headline folder.

## Travel carousel

Run `python3 -m http.server 8000` in this directory and visit http://localhost:8000/#hobbies to try the React Bits FlexCarousel. Drag, swipe, or use the arrow keys. Click a photo to focus it. Captions use the travel images’ alt text in index.html. For direct file access, keep travel-local.js beside index.html. Rebuild after replacing the travel JPEGs to refresh this offline copy. Reduced motion and browsers without WebGL 2 use a three-photo layout.

FlexCarousel and OGL share the greeting bundle. Rebuild both with `npm ci` followed by `npm run build` inside the headline folder.

## About me badge

Click the badge or focus it and press Enter to flip. Drag and release it to swing. The React Bits Lanyard component uses Three.js and displays a flat badge if WebGL is unavailable. To update the portrait, replace assets/images/amy.jpg and rebuild in headline with npm ci and npm run build. The portrait and landscape are embedded in headline.js for offline use.
