# Chol Ruben Maken — Personal Portfolio

Personal portfolio website for **Ustaz Chol Ruben Maken**, Principal of Elite High School, Juba, South Sudan. Educator, nation builder, and community leader.

## Tech Stack

- **React** — component-based UI
- **Vite** — fast dev server and build tool
- **Tailwind CSS v3** — utility-first styling
- **Framer Motion** — scroll-triggered animations
- **React Icons** — icon library

## Design System

| Token | Value |
|---|---|
| Background | `#0A0A0A` (ink black) |
| Accent | `#B91C1C` (deep red) |
| Off-white sections | `#F5F5F0` |
| Heading font | Inter Black — uppercase |
| Body font | Inter |
| Decorative font | Caveat (polaroid label) |

## Project Structure

```
src/
  components/
    Navbar.jsx       # Fixed nav — transparent on hero, white when scrolled
    Hero.jsx         # Full-bleed photo hero with click-to-view modal
    About.jsx        # Bio, stats, polaroid-framed photo
    Education.jsx    # Reverse-chronological academic timeline
    Experience.jsx   # Role history with CURRENT badges
    Gallery.jsx      # Masonry photo grid with lightbox
    Footer.jsx       # Brand, navigation, institutions, social links
    PhotoModal.jsx   # Shared full-screen photo modal
  App.jsx
  index.css
public/
  photos/            # All portrait and event photos
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for Production

```bash
npm run build
```

Output goes to `dist/`.

## Credits

Built by [Chol Daniel](https://choldaniel.com/) · React · Vite · Tailwind CSS
