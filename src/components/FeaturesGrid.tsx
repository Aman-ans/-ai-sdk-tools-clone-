'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Zap, Shield, Layers, Code, Rocket, Sparkles } from 'lucide-react';

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized performance with server-side rendering and automatic code splitting for blazing fast load times.',
  },
  {
    icon: Shield,
    title: 'Type Safe',
    description: 'Full TypeScript support ensures type safety across your entire application with robust compile-time checks.',
  },
  {
    icon: Layers,
    title: 'Component Based',
    description: 'Modular architecture with reusable components that scale effortlessly as your project grows.',
  },
  {
    icon: Code,
    title: 'Developer Experience',
    description: 'Hot module replacement, intuitive API, and comprehensive documentation for seamless development.',
  },
  {
    icon: Rocket,
    title: 'Production Ready',
    description: 'Battle-tested in production with automatic optimizations and best practices built right in.',
  },
  {
    icon: Sparkles,
    title: 'Modern Tooling',
    description: 'Latest web standards with ESNext support, CSS modules, and integrated testing capabilities.',
  },
];

export function FeaturesGrid() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section ref={ref} className="space-y-8">
      <div className="space-y-4 text-center">
        <h2 className="text-foreground">Powerful Features</h2>
        <p className="text-muted max-w-2xl mx-auto">
          Everything you need to build modern web applications with confidence and speed.
        </p>
      </div>
      
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className={`group relative rounded-lg border border-border bg-surface p-6 transition-all duration-300 hover:border-accent/50 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(56,189,248,0.2)] ${
                isVisible ? 'animate-stagger-in' : 'opacity-0'
              }`}
              style={{
                animationDelay: isVisible ? `${index * 100}ms` : '0ms',
              }}
            >
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              
              <div className="relative space-y-4">
                <div className="inline-flex rounded-lg bg-accent/10 p-3 text-accent transition-all duration-300 group-hover:bg-accent/20 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="h-6 w-6" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
