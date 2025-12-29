# Digital Love Letter 💕

A high-end, immersive single-page React application with a luxury romance aesthetic. Built with React, Tailwind CSS, and Framer Motion.

## Features

- ✨ **Floating Hearts Animation**: Delicate pink hearts float from bottom to top with varying speeds
- 🎨 **Luxury Romance Aesthetic**: Soft pastel pinks, cream accents, and elegant serif typography
- 📸 **Image Galleries**: 
  - Hero section with "The Muse"
  - Manifestation Grid (3x2 masonry layout)
  - The 'Han' Gallery with curated images
- 💌 **Interactive Message Card**: Glassmorphism card with heart-burst animation
- 📱 **Fully Responsive**: Optimized for mobile, tablet, and desktop

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
Hannah/
├── src/
│   ├── components/
│   │   ├── FloatingHearts.jsx    # Background heart animation
│   │   ├── Hero.jsx              # Hero section with "The Muse"
│   │   ├── ManifestationGrid.jsx # 3x2 image grid
│   │   ├── HanGallery.jsx        # Curated gallery section
│   │   └── InteractiveMessage.jsx # Glassmorphism message card
│   ├── App.jsx                   # Main app component
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── Han/                          # Image folder
├── Manifestation/                # Image folder
├── package.json
└── vite.config.js
```

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:
- `romance-pink`: #F8E8E8
- `soft-pink`: #F5D7D7
- `cream`: #FFF8F0
- `rose`: #E8B4B8
- `dusty-pink`: #D4A5A9

### Typography

The app uses:
- **Cormorant Garamond** - For headings
- **Playfair Display** - For body text

Fonts are loaded from Google Fonts in `index.html`.

## Image Setup

**Important**: In Vite, static assets must be placed in the `public` folder to be served correctly.

1. Create a `public` folder in the root directory
2. Move the `Han` and `Manifestation` folders into the `public` folder

Your structure should look like:
```
Hannah/
├── public/
│   ├── Han/
│   │   ├── IMG_6005.jpeg
│   │   ├── IMG_6006.jpeg
│   │   ├── IMG_6007.jpeg
│   │   ├── IMG_6008.jpeg
│   │   └── IMG_6009.jpeg
│   └── Manifestation/
│       ├── 1.jpg
│       ├── 2.jpg
│       ├── 3.jpg
│       ├── 4.jpg
│       ├── 5.jpg
│       └── 6.jpg
```

Images will then be accessible at `/Han/IMG_6009.jpeg` and `/Manifestation/1.jpg` etc.

## Notes

- Images should be optimized for web use
- The app uses smooth scrolling for better UX
- All animations are optimized for performance

## License

Private project - Made with ❤️

