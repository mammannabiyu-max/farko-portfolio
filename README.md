# Personal Portfolio

A modern, responsive personal portfolio website built with React, Vite, and Tailwind CSS.

## Features

- **Homepage** - Your name, photo, tagline, CTA buttons, and quick stats
- **About Page** - Bio, skills grid, education, and experience
- **Projects Page** - 3 project cards with images, descriptions, and tech stack
- **Contact Page** - Contact form with name, email, message fields

## Tech Stack

- **React 18** - Component library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **TypeScript** - Type safety
- **React Router DOM** - Client-side routing

## Getting Started

### Prerequisites

- Node.js 18+ or npm 9+
- Git

### Installation

```bash
cd /path/to/Farko
npm install
```

### Development

```bash
npm run dev
```

The development server will be available at `http://localhost:5173`

### Building

```bash
npm run build
```

The production build will be in the `dist/` folder.

### Preview

```bash
npm run preview
```

## Customization

- Update profile photo in `src/pages/Home.tsx`
- Change your name in `src/pages/Home.tsx` (line 16)
- Update bio text in `src/pages/About.tsx`
- Edit skills array in `src/pages/About.tsx`
- Modify project details in `src/pages/Projects.tsx`
- Update contact info in `src/pages/Contact.tsx`
- Replace placeholder images with your own in Unsplash or locally

## File Structure

```
Farko/
├── public/              # Static assets
├── src/
│   ├── pages/
│   │   ├── Home.tsx     # Homepage
│   │   ├── About.tsx    # About page
│   │   ├── Projects.tsx # Projects page
│   │   └── Contact.tsx  # Contact page
│   ├── App.tsx          # Main app with routing
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── dist/                # Production build output
├── index.html           # HTML entry point
├── vite.config.mjs      # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
└── package.json         # Dependencies
```

## License

MIT