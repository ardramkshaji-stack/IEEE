# IEEE Student Branch — Website

This repository contains a simple, responsive single-page website scaffold for an IEEE Student Branch.

Files:
- `index.html` — main site with sections: Home, About IEEE, About SB, Team, Events, Membership, Contact.
- `style.css` — styles and responsive layout.
- `script.js` — small scripts for navigation, smooth scroll, contact form handling.

How to use
1. Open `index.html` in your browser (double-click or use your editor Live Server).
2. Edit the content in `index.html` to add real names, photos, event details, and contact email.
3. Images currently use placeholders — replace with files in the project or hosted URLs.

Notes
- The contact form is client-side only (no backend). To accept messages, connect the form to a backend or use a service like Formspree, Netlify Forms, or an email API.
- For production, consider optimizing images, adding accessibility checks, and adding meta/social tags.

Deployment
- GitHub Pages: create a repository, push these files to the repository root (or `gh-pages` branch) and enable Pages in repository settings. The site will be served from the repo's pages URL.
- Netlify: drag & drop the project folder into Netlify (or connect the Git repository) — Netlify will detect and host the static site. You can also use the Netlify CLI.
- Vercel: connect your Git repository to Vercel and deploy; Vercel serves static sites with automatic previews.

Branding & Accessibility
- This scaffold uses IEEE-friendly blue (`--primary: #0052cc`) and a clean, accessible layout. For official branding assets and detailed guidelines, refer to the IEEE Brand Center and follow trademark usage rules.

Form notes
- The contact form is client-side only. To accept and store messages, connect the form to a backend endpoint or use a third-party form service (Formspree, Netlify Forms, etc.).

Next steps you might want me to implement:
- Add a small JSON data file (e.g., `data/team.json`, `data/events.json`) and render team/events dynamically via JS.
- Connect the contact form to a serverless endpoint (Formspree or a simple serverless function) and show submission feedback.
- Add social icons, branch logo, and fine-tune colors to match official IEEE branding closely.

Next steps you might want me to implement:
- Add a small JSON data file and JS to render team/events dynamically.
- Hook up a serverless form endpoint for contact submissions.
- Add icons, social links, and improved UI/branding.
