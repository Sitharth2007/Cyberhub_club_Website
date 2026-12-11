# CYBER HUB Club Website

> **Secure • Connect • Innovate • Transform**

A modern, dark-cyber themed web application for **CYBER HUB Club**, built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, **React Router**, and **lucide-react**. All dynamic content is driven by editable JSON files in `/src/data`.

---

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Content & Configuration Guide

### 1. Replace the WhatsApp Community Link
Open `src/config/constants.js` and update `WHATSAPP_LINK`:

```js
export const WHATSAPP_LINK = 'https://chat.whatsapp.com/YOUR_ACTUAL_INVITE_CODE';
```

This single constant powers the Navbar button, Floating WhatsApp button, Hero CTA, Team CTA, Events empty state, and Contact page button.

---

### 2. Update the Campus Map Location
Open `src/data/site.json` and update `mapUrl` (the Google Maps share link) and optionally `mapEmbedUrl` (the `src` from Google Maps **Share → Embed a map**):

```json
"mapUrl": "https://maps.app.goo.gl/4xZ37SpMtx3sQzYVA",
"mapEmbedUrl": ""
```

> Note: Google Maps short links (`maps.app.goo.gl/...`) cannot be loaded directly inside an `<iframe>` (`X-Frame-Options`). If `mapEmbedUrl` is left empty, the Contact page renders a location card with an **Open in Maps** / **Launch Google Maps** button pointing to `mapUrl`. To display an interactive embedded iframe, open your pin on Google Maps, click **Share → Embed a map**, and paste the `https://www.google.com/maps/embed?pb=...` URL into `mapEmbedUrl`.

---

### 3. Add or Update an Event
Open `src/data/events.json` and append an entry following this schema:

```json
{
  "id": "evt-unique-id",
  "title": "Event Title",
  "date": "2027-04-15",
  "time": "10:00 AM - 04:00 PM IST",
  "venue": "Main Auditorium",
  "mode": "Offline",
  "type": "Workshop",
  "description": "Short summary of the event.",
  "poster": "/images/events/my-poster.jpg",
  "registrationLink": "https://forms.gle/your-form",
  "deadline": "2027-04-12",
  "speaker": "Speaker Name",
  "participants": 0,
  "winners": "",
  "highlights": "",
  "gallery": []
}
```

- **Automatic Upcoming / Past sorting:** Events with `date >= today` automatically appear in **Upcoming** (sorted nearest first, with a live countdown timer). Once the date passes, they automatically move to **Past** (sorted newest first, displaying `participants`, `winners`, `highlights`, and the `gallery` lightbox).
- Place poster and gallery images inside `public/images/events/` and reference them with `/images/events/filename.jpg`.

---

### 4. Add a Team Member
Open `src/data/team.json` and add an object inside `facultyAdvisors`, `coreTeam`, or `alumni`:

```json
{
  "id": "tm-new",
  "name": "Member Name",
  "role": "Security Lead",
  "domain": "Tech",
  "department": "CSE • 3rd Year",
  "photo": "/images/team/member.jpg",
  "linkedin": "https://linkedin.com/in/username",
  "github": "https://github.com/username"
}
```

- Supported filter domains: `Core`, `Tech`, `Design`, `Content`, `PR`.
- Leave `"photo": ""` if a photo is unavailable—an initials avatar is generated automatically.
- Leave `"alumni": []` empty to hide the Alumni section automatically.

---

### 5. Edit Other Site Content
- `src/data/site.json` — Club tagline, description, email, phone numbers, campus address, Google Map embed URL, social URLs, and Hero typing phrases.
- `src/data/stats.json` — Animated count-up statistics on the Home page.
- `src/data/activities.json` — 6 "What We Do" cards on the Home page.
- `src/data/testimonials.json` — Member testimonials slider (set to `[]` to hide automatically).
- `src/data/about.json` & `src/data/timeline.json` — About page text, mission/vision, objectives, focus domains, timeline, achievements, and faculty message.
- `src/data/faq.json` — FAQ accordion items on the Contact page.

---

### 6. Change Theme Colours
All colours are centralized as RGB CSS variables in `src/index.css` under `:root` and mapped in `tailwind.config.js`:

```css
:root {
  --color-bg: 246 245 241;            /* #F6F5F1 warm off-white */
  --color-bg-alt: 236 234 227;        /* #ECEAE3 alt section */
  --color-surface: 255 255 255;       /* #FFFFFF card/surface */
  --color-border: 217 214 204;        /* #D9D6CC border/divider */
  --color-ink: 11 27 43;              /* #0B1B2B headings */
  --color-text: 31 42 55;             /* #1F2A37 primary text */
  --color-text-secondary: 74 85 101;  /* #4A5565 secondary text */
  --color-muted: 123 133 148;         /* #7B8594 muted */
  --color-primary: 21 88 214;         /* #1558D6 Cyber Blue */
  --color-primary-hover: 14 68 170;   /* #0E44AA hover */
  --color-green: 23 138 74;           /* #178A4A Hub Green */
  --color-blue-soft: 225 234 251;     /* #E1EAFB soft blue fill */
  --color-green-soft: 221 243 228;    /* #DDF3E4 soft green fill */
  --color-dark-panel: 7 17 31;        /* #07111F footer, loader, hero emblem */
  --color-on-dark: 232 238 245;       /* #E8EEF5 text on dark panel */
}
```

Update any RGB triplet in `src/index.css` to re-theme the entire site.

---

## Deployment (Vercel & Netlify)

SPA client-side routing fallbacks are already configured in `vercel.json` and `netlify.toml`.

### Deploy to Vercel
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Framework preset: **Vite** (`npm run build`, output directory: `dist`).
4. Click **Deploy**.

### Deploy to Netlify
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Select **Add new site -> Import an existing project** in [Netlify](https://app.netlify.com/).
3. Netlify reads `netlify.toml` automatically (`npm run build` -> `dist` with `/* -> /index.html` 200 redirect).
4. Click **Deploy site**.
