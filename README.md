# 3D Cube Scroll Interactive Website

A stunning 3D interactive webpage where vertical scrolling triggers smooth cube-flip transitions between sections. Each face of the cube represents a different section (Home, About, Projects, Contact), creating an immersive and memorable user experience.

## Concept

As users scroll vertically, the page rotates a 3D cube along the X-axis. Each 90° rotation reveals a new cube face with its own unique content and design. The scroll motion seamlessly drives the cube rotation with smooth easing, giving the illusion of navigating through 3D space.

## Features

- **3D Cube Navigation**: Vertical scroll controls smooth 3D cube rotation
- **Four Unique Sections**: Each cube face is a full-screen section with custom design
  - 🏠 **Home**: Hero section with animated typography and gradients
  - 👥 **About**: Company info with 3D floating geometry and statistics
  - 💼 **Projects**: Portfolio showcase with project cards
  - 📧 **Contact**: Get in touch section with social links and CTAs
- **Scroll-Driven Animation**: GSAP ScrollTrigger powers buttery-smooth transitions
- **CSS 3D Transforms**: Perspective effects create depth and realism
- **Three.js Integration**: WebGL-powered 3D objects on select faces
- **Lighting & Shadows**: Gradients and overlays simulate realistic lighting
- **Mobile Responsive**: Falls back to vertical fade transitions on mobile
- **Accessibility**: Respects `prefers-reduced-motion` preferences
- **Performance Optimized**: GPU-accelerated with efficient rendering

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS 3D
- **Animations**: GSAP 3.13 with ScrollTrigger
- **3D Graphics**: Three.js 0.180
- **Build Tool**: Next.js built-in compiler

## Project Structure

```
animated-website/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Main page with cube faces
│   └── globals.css             # Global styles + 3D CSS
├── components/
│   ├── CubeScroll.tsx          # Core cube rotation logic
│   ├── ThreeScene.tsx          # WebGL 3D scene renderer
│   └── cube-faces/
│       ├── HomeFace.tsx        # Home/Hero cube face
│       ├── AboutFace.tsx       # About section cube face
│       ├── ProjectsFace.tsx    # Projects portfolio cube face
│       └── ContactFace.tsx     # Contact section cube face
└── package.json
```

## Architecture & Key Components

### CubeScroll Component (`components/CubeScroll.tsx`)

The heart of the 3D cube experience:

- **3D Transform Setup**: Uses CSS `perspective` and `transform-style: preserve-3d`
- **Scroll Integration**: GSAP ScrollTrigger maps scroll progress to cube rotation
- **Face Positioning**: Each cube face positioned with `rotateX()` and `translateZ()`
- **Smooth Transitions**: Easing functions create natural rotation feel
- **Mobile Fallback**: Detects screen size and switches to vertical sections
- **Progress Tracking**: Shows current section indicator

Key features:
```typescript
// Scroll-triggered rotation
scrollTrigger: {
  scrub: 1.5,              // Smooth scrubbing
  pin: true,               // Pin container during animation
  end: faces.length * 100vh // Total scroll distance
}

// Cube rotation per face
rotationX: index * -90     // 90° per section
```

### Cube Face Components

Each face is a standalone React component with:

1. **HomeFace**: Animated hero text with gradient background and pulsing blobs
2. **AboutFace**: Split layout with 3D octahedron and company stats
3. **ProjectsFace**: Grid of project cards with hover effects
4. **ContactFace**: Social links and call-to-action buttons

All faces include:
- Custom animations on content entry
- Unique color schemes and gradients
- Responsive layouts
- Interactive elements

### ThreeScene Component (`components/ThreeScene.tsx`)

WebGL renderer for 3D objects:

- Supports multiple geometries (sphere, box, octahedron, torus)
- Customizable colors and rotation speeds
- Proper cleanup on unmount
- Responsive canvas sizing
- Lighting setup with ambient and point lights

## Getting Started

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd Animated-website

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the 3D cube in action.

### Build

```bash
npm run build
npm start
```

## Customization

### Adding a New Cube Face

1. Create a new face component in `components/cube-faces/`:

```tsx
// NewFace.tsx
export default function NewFace() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <h2>New Section</h2>
    </div>
  );
}
```

2. Add to the faces array in `app/page.tsx`:

```tsx
const cubeFaces = [
  // ... existing faces
  {
    id: "new",
    component: <NewFace />,
    color: "#custom-color",
  },
];
```

### Customizing Cube Rotation

Edit `components/CubeScroll.tsx`:

```tsx
// Change rotation axis
rotationX: i * -90  // Vertical rotation
rotationY: i * -90  // Horizontal rotation

// Adjust easing
ease: "power2.inOut"  // Smooth ease
ease: "elastic.out"   // Bouncy feel

// Change scroll speed
scrub: 1.5  // Default
scrub: 3    // Slower
scrub: 0.5  // Faster
```

### Styling & Colors

Update face colors in `app/page.tsx`:

```tsx
color: "#000000"  // Black
color: "#991b1b"  // Dark red
color: "#1e3a8a"  // Dark blue
color: "#064e3b"  // Dark green
```

Add custom CSS in `app/globals.css`:

```css
.cube-container {
  perspective: 1200px;  /* Adjust 3D depth */
}
```

## How It Works

### 3D Cube Setup

1. **Container**: Sets `perspective: 1200px` for 3D space
2. **Cube**: Parent div with `transform-style: preserve-3d`
3. **Faces**: Four divs positioned in 3D space:
   - Face 1: `rotateX(0deg) translateZ(400px)` - Front
   - Face 2: `rotateX(90deg) translateZ(400px)` - Top
   - Face 3: `rotateX(180deg) translateZ(400px)` - Back
   - Face 4: `rotateX(270deg) translateZ(400px)` - Bottom

### Scroll Animation

```javascript
// GSAP animates cube rotation based on scroll
gsap.timeline({
  scrollTrigger: {
    trigger: container,
    start: "top top",
    end: "+=400vh",      // 4 sections × 100vh
    scrub: 1.5,          // Smooth scroll sync
    pin: true            // Pin during animation
  }
})
```

As you scroll:
- 0-100vh: Face 1 (Home) visible
- 100-200vh: Cube rotates to Face 2 (About)
- 200-300vh: Cube rotates to Face 3 (Projects)
- 300-400vh: Cube rotates to Face 4 (Contact)

## Performance Optimization

- **GPU Acceleration**: `will-change: transform` on cube
- **Backface Culling**: `backface-visibility: hidden` on faces
- **Efficient Scrubbing**: GSAP's scrub provides smooth 60fps
- **Conditional Rendering**: 3D only on desktop, simple sections on mobile
- **Three.js Cleanup**: Proper disposal of geometries and materials

## Browser Support

- Chrome/Edge: Full support with hardware acceleration
- Firefox: Full support
- Safari: Full support (iOS may show simplified version)
- Mobile: Vertical section fallback for better UX

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Other Platforms

Build and deploy the `.next` folder:

```bash
npm run build
# Upload .next, public, and package.json
```

## Inspiration & References

- [GSAP ScrollTrigger Docs](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [CSS 3D Transforms](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/perspective)
- [Three.js Documentation](https://threejs.org/docs/)
- Award-winning 3D scroll sites on [Awwwards](https://www.awwwards.com/)

## Troubleshooting

### Cube not rotating smoothly

- Check that `transform-style: preserve-3d` is on parent
- Ensure faces have `backface-visibility: hidden`
- Verify ScrollTrigger is registered: `gsap.registerPlugin(ScrollTrigger)`

### 3D not working on mobile

- This is expected behavior for performance
- Mobile uses vertical section fallback
- Test on desktop for full 3D effect

### Faces appearing in wrong order

- Verify face rotation angles are correct (0°, 90°, 180°, 270°)
- Check `translateZ` distance matches for all faces
- Ensure perspective is set on container, not faces

## License

MIT

## Credits

Built with cutting-edge web technologies to showcase the possibilities of 3D interactive experiences on the web. Perfect for portfolios, product showcases, and immersive storytelling.
