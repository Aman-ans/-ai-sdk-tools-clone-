# Next.js 14 + Tailwind CSS Dark Theme

A modern Next.js 14 foundation with TypeScript, Tailwind CSS, and a carefully crafted dark theme optimized for immersive single-page experiences.

## Features

- **Next.js 14** with App Router and TypeScript
- **Tailwind CSS 3.4** with custom dark color palette
- **JetBrains Mono** font via next/font for beautiful monospace typography
- **Accessibility-first** design:
  - Visible focus indicators with ring styling
  - Skip to main content link for keyboard users
  - Semantic HTML structure
  - WCAG 2.1 Level AA compliant contrast ratios
  - ARIA labels where appropriate
- **Performance optimizations**:
  - Intersection Observer for scroll-triggered animations
  - Lazy loading images with Next.js Image component
  - will-change CSS for smoother animations
  - Optimized animation timing functions
- **Smooth animations**:
  - Page-load fade-in
  - Scroll-triggered section animations
  - Reduced motion support for user preferences
- **Responsive design** with mobile-first approach
- **Custom spacing scale** for precise layout control
- **Styled footer** with logo, tagline, and Vercel attribution

## Color Palette

The theme uses a dark, sophisticated color palette:

- **Background**: `#050505` - Deep black background
- **Surface**: `#101014` - Elevated surface color
- **Surface Highlight**: `#17171d` - Hover states
- **Foreground**: `#f4f4f5` - Primary text
- **Muted**: `#a1a1aa` - Secondary text
- **Border**: `#27272a` - Subtle borders
- **Accent**: `#38bdf8` - Sky blue for interactive elements

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── globals.css           # Global styles with Tailwind directives
│   │   ├── layout.tsx             # Root layout with metadata and font
│   │   └── page.tsx               # Home page with animated sections
│   ├── components/
│   │   ├── AnimatedSection.tsx    # Scroll-triggered animation wrapper
│   │   ├── Footer.tsx             # Footer with logo and Vercel attribution
│   │   └── PageTransition.tsx     # Page-load fade-in wrapper
│   └── hooks/
│       └── useIntersectionObserver.ts  # Intersection Observer hook
├── public/
│   ├── favicon.svg                # Custom favicon
│   └── logo.svg                   # Logo for footer
├── tailwind.config.ts             # Tailwind configuration with animations
├── tsconfig.json                  # TypeScript configuration
└── next.config.js                 # Next.js configuration
```

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette.

### Typography

The project uses JetBrains Mono. To change the font, edit the import in `src/app/layout.tsx`.

### Animations

Custom animations are defined in `tailwind.config.ts` and can be used with classes like `animate-fade-in`, `animate-slide-up`, and `animate-float`.

For scroll-triggered animations, use the `AnimatedSection` component:

```tsx
import AnimatedSection from '@/components/AnimatedSection';

<AnimatedSection className="space-y-6" delay={100}>
  {/* Your content */}
</AnimatedSection>
```

## Accessibility

This project follows WCAG 2.1 Level AA guidelines:

- All interactive elements have visible focus states
- Color contrast ratios meet AA standards (4.5:1 for normal text)
- Semantic HTML is used throughout
- Skip link provided for keyboard navigation
- Images have descriptive alt text
- Respects `prefers-reduced-motion` user preference

## Performance

Performance optimizations include:

- Intersection Observer API for scroll animations (no unnecessary repaints)
- Next.js Image component for automatic image optimization
- `will-change` CSS property for smooth animations
- Lazy loading for images
- Optimized font loading with `display: swap`
- Minimal JavaScript with efficient React hooks

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
