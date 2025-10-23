'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ArrowRight, Download, Github, BookOpen } from 'lucide-react';

interface CTAButton {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  variant?: 'primary' | 'secondary';
}

const ctaButtons: CTAButton[] = [
  {
    icon: Github,
    label: 'View on GitHub',
    href: '#',
    variant: 'primary',
  },
  {
    icon: Download,
    label: 'Download Template',
    href: '#',
    variant: 'secondary',
  },
  {
    icon: BookOpen,
    label: 'Read Documentation',
    href: '#',
    variant: 'secondary',
  },
];

export function ChooseToolsCTA() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface via-surface to-surfaceHighlight p-12 text-center transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(56,189,248,0.1),transparent)]" />
      
      <div className="relative space-y-8">
        <div className="space-y-4">
          <h2 className="text-foreground">Choose Your Tools</h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            Get started with our powerful toolkit. Explore the source code, download the template, or dive into comprehensive documentation.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {ctaButtons.map((button, index) => {
            const Icon = button.icon;
            const isPrimary = button.variant === 'primary';
            
            return (
              <a
                key={button.label}
                href={button.href}
                className={`group relative inline-flex items-center gap-2 rounded-lg px-6 py-3 font-medium transition-all duration-300 ${
                  isPrimary
                    ? 'border-2 border-accent bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 hover:shadow-[0_0_30px_rgba(56,189,248,0.4)]'
                    : 'border-2 border-accent bg-transparent text-accent hover:bg-accent hover:text-accent-foreground hover:scale-105 hover:shadow-[0_0_20px_rgba(56,189,248,0.3)]'
                } ${
                  isVisible ? 'animate-stagger-in' : 'opacity-0'
                }`}
                style={{
                  animationDelay: isVisible ? `${index * 100}ms` : '0ms',
                }}
              >
                <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                <span>{button.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            );
          })}
        </div>

        <div className="pt-4">
          <p className="text-sm text-muted">
            Free and open source. MIT licensed.
          </p>
        </div>
      </div>
    </section>
  );
}
