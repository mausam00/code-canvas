# TimeShift

TimeShift is an interactive time-travel field guide. Explore three grounded moments from history and one clearly imagined future. Each era changes the scene, color palette, cursor mark, story discoveries, and hands-on activity.

## Run locally

The project is a static site with no build step or package installation.

1. Open `index.html` in a current browser, or serve the folder with any static file server.
2. For example, from this folder run `npx serve .` and open the local address it prints.

The Google Fonts import is optional; the site falls back to system serif and sans-serif fonts if fonts are unavailable offline.

## Explore

- Choose an era from the timeline, or use the left and right arrow keys.
- Select any of the six pulsing `+` markers inside the scene to read a story. Move through the six entries with the story arrows.
- Answer the era’s mission question and try its unique activity: align a sundial, layer a woodblock print, tune a radio signal, or route a future city grid.
- Explore `images.html` to filter, search, save, and enlarge the visual collection. Open `videos.html` to filter and play the era films.
- Your score and saved image collection stay in this browser. Use “Reset discoveries” to clear mission and activity progress.
- Turn on optional tones with the sound control.
- On a mouse or trackpad, each era has its own custom cursor symbol. Touch screens use their normal controls.

The future city is an imaginative setting, not a prediction. Historical descriptions are short introductions for exploration. Images are served from credited museum, NASA, Wikimedia Commons, and Unsplash sources; film playback is embedded from YouTube. Those media need an internet connection.

## Accessibility

TimeShift includes semantic page regions, keyboard controls, visible focus states, screen-reader announcements for discoveries and answers, responsive layouts, and a `prefers-reduced-motion` mode. Sound starts off and is only synthesized after the visitor turns it on.

## Deploy

This is a static project; deploy the contents of this folder as the site root. No environment variables, server functions, or database are needed.

### Netlify (quickest)

1. Open [Netlify Drop](https://app.netlify.com/drop) and sign in.
2. Drag the `TimeShift` folder onto the deploy area.
3. Netlify will publish the site and show its public URL. You can add a custom domain in the site settings.

### Vercel

1. Import a Git repository containing this folder into Vercel.
2. Set the project root to `outputs/TimeShift`, choose **Other** as the framework preset, and leave the build command empty. The project root itself is the static output.
3. Deploy. Vercel will provide a public URL and redeploy when the connected branch changes.

### Render

1. Push the project files to a GitHub repository. If this folder is the repository root, upload `index.html`, `images.html`, `videos.html`, `styles.css`, `enhancements.css`, `media.css`, `app.js`, `media.js`, and `README.md` at the top level.
2. In Render, choose **New + → Static Site**, connect GitHub, and select the repository and branch.
3. Set **Build Command** to `echo "No build needed"` and **Publish Directory** to `.`. Leave **Root Directory** blank when the files are at the repository root.
4. Deploy. Render supplies a public `onrender.com` URL and can redeploy from new commits to the linked branch.

If you keep the project in a subfolder such as `outputs/TimeShift`, set that as Render's **Root Directory** and keep **Publish Directory** as `.`.

## Files

- `index.html` — main time-travel experience
- `images.html` — searchable, filterable, saveable image archive and lightbox
- `videos.html` — era film room with on-demand video embeds
- `styles.css` and `enhancements.css` — base theme, era art direction, and scroll/motion details
- `media.css` — responsive archive and film-room design
- `app.js` and `media.js` — stories, activities, galleries, cursor, transitions, and saved progress
- `README.md` — local run and deployment instructions
