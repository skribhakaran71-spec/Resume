# S KRIBHAKARAN — Plain HTML5, CSS3 & Vanilla JS Portfolio

## Structure
- `index.html` — Public portfolio with inline Admin Edit Mode when authenticated.
- `admin.html` — Admin Login page (`/portfolio/admin.html`) powered by Supabase Auth.
- `css/style.css` & `css/admin.css` — Plain CSS3 dark glassmorphic theme.
- `js/config.js` — Add your `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
- `js/auth.js`, `js/database.js`, `js/script.js`, `js/admin.js` — Vanilla JavaScript modules.

## Setup
1. Run `../supabase/schema.sql` in your Supabase SQL Editor.
2. Create an admin user in Supabase **Authentication → Users**.
3. Add your `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `js/config.js`.
4. On the first contact-form submission, FormSubmit sends an activation email to `skribhakaran71@gmail.com`. Confirm that email to enable message delivery.
5. Open `index.html` with a local static server (e.g., `npx serve portfolio`).
