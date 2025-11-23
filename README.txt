Om Multispeciality Hospital — React (Vite) multilingual website
-------------------------------------------------------------

Contents:
- package.json, vite.config.js
- index.html
- src/ (React source)
- public/images (gallery and doctor images)

Quick start (on your machine):
1. Install Node.js (v18+) and npm/yarn.
2. In project folder run:
   npm install
   npm run dev
   (Open http://localhost:5173)

Build for production:
   npm run build
   npm run preview

Deploy to GitHub Pages (simple):
1. Create a new GitHub repo and push this project.
2. Build the site: npm run build
3. Copy contents of `dist/` directory to the `gh-pages` branch and set repository Pages to serve from `gh-pages` branch (or use GitHub Actions to automate).
Alternatively you can host the `dist/` folder on Netlify / Vercel (drag & drop) for free.

To add Google Form link:
- Open src/App.jsx and replace the value of `appointmentLink` with your Google Form share link (https://forms.gle/...)