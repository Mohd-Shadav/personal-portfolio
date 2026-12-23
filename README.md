# Mohd Shadav: portfolio

React 19, Vite, Tailwind CSS 4, React Three Fiber, Motion and Lucide icons.

## Run it

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production files in dist/
npm run preview   # check the production build
```

## Publish

- **Netlify or Vercel:** build command `npm run build`, output folder `dist`.
- If the site moves to a new address, update the three `mohd-shadav-portfolio.netlify.app` URLs in `index.html`.

## Edit the content

All text lives in `src/data/`. You do not need to touch the components.

| To change | Edit |
| --- | --- |
| Status line, headline, biography, email, links | `profile.js` |
| Your photo | Save `public/images/portrait.jpg` (about 900 x 1125), then set `portrait: 'images/portrait.jpg'` in `profile.js` |
| Your resume | Replace `public/Mohd-Shadav-Resume.pdf` with the new PDF, keeping the file name |
| Jobs | `experience.js` (the timeline bars are drawn from the dates) |
| Projects, screenshots, live and GitHub links | `projects.js` |
| Skills | `skills.js` |
| Teaching topics and the code lesson | `training.js` |
| Education | `education.js` |

### Project links

- `githubUrl: ''` hides the GitHub button. Paste a repository URL to show it.
- `liveUrl: ''` replaces **View Project** with **Ask about this project**.

### Assessment Tracker

In `projects.js`, fill in `features`, `stack` and `liveUrl` when you are ready. To use a screenshot, copy the `preview` shape from the Drixcat entry.

## Structure

```
src/
  data/         content
  sections/     one file per page section
  components/   shared pieces: button, navigation, previews
  three/        the 3D sculpture, its lighting and particles
  hooks/  lib/  small helpers
```

## 3D and motion

- The sculpture is generated in code, so there is no model file to download. It loads after the page text.
- It stops drawing when the hero is off screen, and uses less detail on small screens.
- `public/images/sculpture.webp` is shown when WebGL is missing, data saver is on, or the scene fails.
- With reduced motion switched on, the sculpture stays still and the page animations are turned off.
