# دعوة زفاف محمد & بسملة — Luxury Interactive Wedding Invitation

A premium, cinematic, single-page wedding invitation built with **plain HTML5,
CSS3 and vanilla JavaScript** — no frameworks, no build step. Just open
`index.html` in a browser, or serve the folder with any static file server.

## ✨ What's inside

- **Black loading screen** with an animated golden monogram (م & ب) that
  draws itself in with SVG stroke animation.
- **A realistic 3D envelope** — layered CSS (paper gradients, gold border,
  drop shadows, gentle floating animation) with a wax seal.
- **Click-to-open interaction**: the wax seal cracks and shrinks away, the
  flap folds back with a 3D rotation, and the invitation card slides out
  and settles in front of camera — followed by gold sparkles, falling
  petals and a confetti burst.
- **Romantic piano music** that starts the moment the envelope opens, with
  a floating mute/unmute button (top corner, always visible).
- **Full scrolling site** underneath the envelope stage:
  - Hero (parallax photo, verse, date)
  - Invitation section with both names and a formal invitation paragraph
  - Live countdown to **Friday, 17 July 2026 – 8:00 PM** (Cairo time)
  - A luxury photo gallery with hover zoom + light-sheen reflections
  - Wedding details card (date / time / venue) with a **Google Maps** button
  - **WhatsApp RSVP** button that opens a pre-filled confirmation message
  - Closing message: *"ننتظر حضوركم لتكتمل فرحتنا ❤️"*
- Scroll-reveal animations, scroll-based parallax, subtle mouse parallax
  on the hero, smooth scrolling, and full keyboard accessibility on the
  envelope (Tab + Enter/Space opens it too).
- Fully responsive: phones, tablets, and desktop.
- Respects `prefers-reduced-motion` (disables decorative animation loops
  for users who've asked their OS to reduce motion).

## 📁 Project structure

```
wedding-invitation/
├── index.html              # Markup for every section
├── style.css                # All design tokens, layout, animation
├── script.js                 # Loader, envelope logic, FX, countdown, scroll
├── assets/
│   ├── images/
│   │   ├── hero.jpg          # used in: opening background + hero + gallery
│   │   ├── invitation.jpg    # used in: card inside envelope + invitation section
│   │   ├── gallery-1.jpg     # gallery
│   │   └── gallery-2.jpg     # gallery
│   ├── music/
│   │   ├── romantic-piano.mp3   ← you need to add this file (see below)
│   │   └── ADD_MUSIC_HERE.txt
│   └── fonts/
│       └── NOTE.txt          # fonts are pulled from Google Fonts by default
└── README.md
```

## ✅ Everything is in place

All four couple photos and the background music track are already added:

- `hero.jpg` — behind the glass, waving
- `invitation.jpg` — walking hand in hand
- `gallery-1.jpg` — by the river, peace sign
- `gallery-2.jpg` — in the wheat field
- `assets/music/romantic-piano.mp3` — starts on envelope-open, mute button toggles it

Nothing further is required to view the finished site.

## 🎛️ Customizing

- **Colors / fonts** live as CSS custom properties at the top of
  `style.css` under `:root` — change `--gold`, `--ink`, `--ivory`, etc. and
  the whole palette updates.
- **Wedding date/time** for the countdown is set in `script.js`:
  ```js
  const WEDDING_DATE = new Date('2026-07-17T20:00:00+03:00').getTime();
  ```
- **WhatsApp RSVP number/message** is also in `script.js`:
  ```js
  const phone = '201019616390';
  const message = 'السلام عليكم، أؤكد حضوري لحفل زفاف محمد البهنسي وبسملة أحمد يوم 17/07/2026';
  ```
- **Google Maps link** is a plain `href` on the "افتح الموقع على الخريطة"
  button in `index.html` — swap it for a new maps link any time.

## 🌐 Deploying

Because this is 100% static files, you can host it anywhere:
- Drag-and-drop the folder onto Netlify or Vercel
- Push it to a GitHub repo and enable GitHub Pages
- Upload it to any regular web host via FTP

No server-side code, database, or build step required.

---

بالحب نبنيها، وبالفرح نُهديها 🤍✨
