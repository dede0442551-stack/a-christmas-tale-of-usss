# A CHRISTMAS TALE OF US 🎄💗

A little Christmas fantasy adventure made as a first-anniversary gift.

## Play locally
This is a static website using HTML, CSS, JavaScript modules and Three.js from jsDelivr.

Because the game uses JavaScript modules, open it through a local web server or publish it with a static hosting service. Opening `index.html` directly as a file may be blocked by some browsers.

## Publish free with Cloudflare Pages
1. Sign in to Cloudflare.
2. Open **Workers & Pages** (the menu wording may vary).
3. Choose **Create application** → **Pages** → **Connect to Git**.
4. Select the GitHub repository `a-christmas-tale-of-us`.
5. Select branch `main`.
6. For a static HTML project, leave the build command empty and set the build output directory to `/` (repository root). If the dashboard requires a framework preset, choose **None**.
7. Deploy. Open the generated `pages.dev` address to test the site.

## Controls
- Desktop: WASD or arrow keys to move; Space to jump.
- iPad / mobile: use the on-screen directional pad and jump button.
- Password: `241268`.

## Edit the quiz
Open `missions.js` on GitHub and edit the `quizQuestions` array. Each question has:
- `q`: question text
- `a`: three answer choices
- `correct`: correct answer index (starts at 0)
- `why`: feedback text after answering

## Personalize the ending
Edit the default letter in `index.html`, or tap the letter in the ending screen to change it. The edited letter is saved in that browser on that device.

## Project files
- `index.html` — screens and page structure
- `style.css` — responsive design and visual theme
- `script.js` — password, missions, quiz, progress saving and interface
- `game3d.js` — Three.js world, characters, collectibles and controls
- `missions.js` — editable quiz questions

## Notes
- Progress is stored in the browser's local storage on the current device.
- Three.js is loaded from jsDelivr and the fonts are loaded from Google Fonts, so an internet connection is needed.
- This is a starter playable 3D adventure. The characters are built from simple 3D shapes; custom character models, recorded music, personal photos and a cinematic cutscene have not been added yet.
- No account or paid database is required.

## Deployment
Cloudflare Workers serves only the files inside `public/`, as configured in `wrangler.jsonc`.
