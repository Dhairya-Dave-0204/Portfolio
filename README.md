# Dhairya Dave portfolio (V1)
Run: `npm install`, `npm run dev`. Build: `npm run build` (output in dist/).
- Contact form: copy .env.example to .env and set VITE_WEB3FORMS_ACCESS_KEY. Without it, the form opens the visitor's email app.
- Resume: public/resume/Dhairya_Dave_Resume.pdf (it shows your phone number; replace with a redacted copy before deploying).
- Photos: put them in public/images and update `src/components/personal/BeyondCode.jsx` (slots are in `src/data/personal.js`).

## Structure (under src/)
- pages/ one folder per route; routes/AppRoutes.jsx; layouts/MainLayout.jsx
- components/ shared UI, layout and command palette
- data/ all content; config/navigation.js; services/ Web3Forms; styles/index.css colours

## Projects (src/data/projects.js)
- Add: copy an entry and give it a unique `slug`. It appears on /projects, in the palette and at /projects/slug.
- Feature on home: `featured: true` plus `featuredOrder`. `flagship: true` gives the large treatment.
- Hide: `visible: false`. Empty fields are not rendered.
- Images: `{ src: '/images/projects/x.png', alt: '...' }` in `images`.
