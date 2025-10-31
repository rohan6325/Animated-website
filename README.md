# Awwwards-Style Horizontal Scroll Website

A modern, award-worthy single-page website featuring horizontal scroll triggered by vertical scrolling, 3D WebGL animations, and rich micro-interactions built with Next.js, GSAP, and Three.js.

## Features

- **Vertical-to-Horizontal Scroll**: As users scroll vertically, content moves horizontally, creating a cinematic portfolio experience
- **3D WebGL Graphics**: Interactive Three.js scenes integrated into sections
- **GSAP Animations**: Smooth, performant animations using GSAP and ScrollTrigger
- **Responsive Design**: Mobile-friendly with fallback to vertical scroll on small screens
- **Accessibility**: Respects `prefers-reduced-motion` user preferences
- **Performance Optimized**: Efficient rendering and animation techniques

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: GSAP with ScrollTrigger plugin
- **3D Graphics**: Three.js
- **Smooth Scrolling**: Lenis (optional enhancement)

## Project Structure

```
animated-website/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page with sections
│   └── globals.css          # Global styles
├── components/
│   ├── HorizontalScroll.tsx # Core horizontal scroll logic
│   ├── Section.tsx          # Reusable section component
│   ├── ThreeScene.tsx       # 3D WebGL scene component
│   └── sections/
│       ├── Hero.tsx         # Hero section
│       ├── About.tsx        # About section with 3D
│       ├── CaseStudy.tsx    # Case study section
│       └── Contact.tsx      # Contact section
├── public/
│   └── models/              # 3D models (optional)
└── package.json
```

## Architecture & Key Components

### HorizontalScroll Component

The core component that transforms vertical scroll into horizontal movement:

- Uses GSAP ScrollTrigger to pin the container and translate it horizontally
- Calculates total scroll width based on number of sections
- Falls back to vertical scroll on mobile devices
- Respects reduced motion preferences

### Section Component

Reusable wrapper for each horizontal panel:

- Each section is 100vw wide
- Animates content on entry using ScrollTrigger
- Supports custom background colors and styling

### ThreeScene Component

Renders 3D WebGL graphics:

- Supports multiple geometry types (box, sphere, torus, octahedron)
- Customizable colors and rotation speeds
- Auto-cleanup on unmount
- Responsive canvas sizing

### Individual Sections

1. **Hero**: Large typography with split-text animations
2. **About**: 3D rotating geometry with descriptive content and stats
3. **Case Study**: Featured project with parallax layers
4. **Contact**: Interactive contact methods with hover effects

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Customization

### Adding New Sections

1. Create a new component in `components/sections/`
2. Use the `Section` wrapper component
3. Add `animate-on-scroll` class to elements you want to animate
4. Import and add to `app/page.tsx`

```tsx
import NewSection from "@/components/sections/NewSection";

// In HorizontalScroll
<HorizontalScroll>
  <Hero />
  <About />
  <NewSection />
  <Contact />
</HorizontalScroll>
```

### Customizing 3D Scenes

The `ThreeScene` component accepts props:

```tsx
<ThreeScene
  geometryType="sphere"    // "box" | "sphere" | "torus" | "octahedron"
  color="#ffffff"          // Hex color
  rotationSpeed={0.005}    // Rotation speed
/>
```

### Styling

- Global styles: `app/globals.css`
- Tailwind config: `tailwind.config.ts`
- CSS variables for theming in `:root`

## Performance Considerations

- 3D scenes are optimized with proper cleanup
- ScrollTrigger instances are killed on unmount
- Reduced motion preferences are respected
- Mobile devices use simplified vertical scroll
- Animations use `will-change` for GPU acceleration

## Accessibility

- Keyboard navigation supported
- Reduced motion preference respected
- Semantic HTML structure
- ARIA labels where appropriate
- High contrast ratios for text

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Vertical scroll fallback

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Other Platforms

Build the project and deploy the `.next` folder:

```bash
npm run build
```

## Inspiration

This project is inspired by award-winning websites from:
- [Awwwards](https://www.awwwards.com/)
- [OVA Investment](https://ova-investment.com/)
- [Orage Studio](https://orage.studio/)
- [Urban Jurgensen](https://urbanjurgensen.com/)

## License

MIT

## Credits

Built with modern web technologies to showcase the possibilities of creative web design and development.
