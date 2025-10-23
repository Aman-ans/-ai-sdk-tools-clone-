'use client';

import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import type { HTMLAttributes, ReactNode } from 'react';

interface AnimatedSectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  delay?: number;
}

export default function AnimatedSection({
  children,
  className = '',
  delay = 0,
  ...rest
}: AnimatedSectionProps) {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
        willChange: isVisible ? 'auto' : 'opacity, transform',
      }}
      {...rest}
    >
      {children}
    </section>
  );
}
