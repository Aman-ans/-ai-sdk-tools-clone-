# Next.js 14 + Tailwind CSS Dark Theme

A modern Next.js 14 foundation with TypeScript, Tailwind CSS, and a carefully crafted dark theme optimized for immersive single-page experiences.

## Features

- **Next.js 14** with App Router and TypeScript
- **Tailwind CSS 3.4** with custom dark color palette
- **JetBrains Mono** font via next/font for beautiful monospace typography
- **Accessibility-first** focus states with visible ring indicators
- **Reduced motion** support for users who prefer less animation
- **Custom spacing scale** for precise layout control
- **Smooth animations** (fade-in, slide-up, float, stagger-in, glow effects)
- **Features Grid** with 3-column responsive layout, iconography, hover glow/elevation
- **Scroll animations** with Intersection Observer for staggered entrance effects
- **CTA Section** with outlined buttons, arrow icons, and hover fill transitions
- **Lucide React** icons for beautiful, consistent iconography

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
│   │   ├── globals.css      # Global styles with Tailwind directives
│   │   ├── layout.tsx        # Root layout with metadata and font
│   │   └── page.tsx          # Home page
│   ├── components/
│   │   ├── FeaturesGrid.tsx  # 3-column features grid with animations
│   │   ├── ChooseToolsCTA.tsx # CTA section with buttons
│   │   └── index.ts          # Component exports
│   └── hooks/
│       └── useScrollAnimation.ts # Intersection Observer hook
├── public/
│   └── favicon.svg           # Custom favicon
├── tailwind.config.ts        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
└── next.config.js            # Next.js configuration
```

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette.

### Typography

The project uses JetBrains Mono. To change the font, edit the import in `src/app/layout.tsx`.

### Animations

Custom animations are defined in `tailwind.config.ts` and can be used with classes like `animate-fade-in`, `animate-slide-up`, `animate-float`, `animate-stagger-in`, and `animate-glow-pulse`.

### Components

The project includes reusable components:

- **FeaturesGrid**: A responsive 3-column grid with hover effects, glow animations, and scroll-triggered staggered entrance
- **ChooseToolsCTA**: A call-to-action section with outlined buttons that fill on hover with arrow icons

### Scroll Animations

Use the `useScrollAnimation` hook to trigger animations when elements enter the viewport:

```tsx
const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
