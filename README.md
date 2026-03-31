# Remedy Flow

A modern Next.js starter with Tailwind CSS featuring a beautiful, distinctive dark theme design.

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Features

- ⚡ **Next.js 14** with App Router
- 🎨 **Tailwind CSS** with custom design system
- 🌙 **Dark theme** with ember accents
- ✨ **Smooth animations** and transitions
- 📱 **Fully responsive** design
- 🔤 **Custom typography** with Outfit & Syne fonts
- 🧩 **Modular components** ready to extend

## Project Structure

```
src/
├── app/
│   ├── globals.css    # Global styles & Tailwind imports
│   ├── layout.js      # Root layout
│   └── page.js        # Home page
└── components/
    ├── Header.js      # Navigation header
    ├── Hero.js        # Hero section
    ├── Features.js    # Features grid
    ├── CTA.js         # Call-to-action section
    └── Footer.js      # Footer component
```

## Customization

### Colors

The design uses a custom color palette defined in `tailwind.config.js`:

- **Midnight** - Deep blues for backgrounds
- **Ember** - Orange accents for CTAs and highlights

### Fonts

- **Outfit** - Clean sans-serif for body text
- **Syne** - Bold display font for headings

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint


## To run docker.

### Build 
docker build -t nextjs-docker .

### Run the image.
docker run -p 3000:3000 nextjs-docker

