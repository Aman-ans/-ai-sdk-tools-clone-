'use client';

import { useState, useRef, KeyboardEvent } from 'react';

interface CollapsiblePanelProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  delay?: number;
}

export default function CollapsiblePanel({
  title,
  children,
  defaultOpen = false,
  delay = 0,
}: CollapsiblePanelProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);

  const toggle = () => setIsOpen(!isOpen);
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        toggle();
        break;
      case 'ArrowRight':
        e.preventDefault();
        open();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        close();
        break;
      case 'ArrowDown':
        if (isOpen) {
          e.preventDefault();
        }
        break;
      case 'ArrowUp':
        if (isOpen) {
          e.preventDefault();
        }
        break;
    }
  };

  return (
    <div
      className="animate-fade-in border-l-2 border-border pl-4"
      style={{ animationDelay: `${delay}ms` }}
    >
      <button
        onClick={toggle}
        onKeyDown={handleKeyDown}
        aria-expanded={isOpen}
        aria-controls={`panel-content-${title}`}
        className="flex w-full items-center gap-2 rounded px-1 py-0.5 text-left text-sm text-muted transition-colors hover:text-foreground focus-visible:text-foreground"
      >
        <span
          className="inline-block transition-transform"
          style={{
            transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
          }}
        >
          ▸
        </span>
        <span>{title}</span>
      </button>
      <div
        id={`panel-content-${title}`}
        ref={contentRef}
        className="overflow-hidden transition-all duration-300"
        style={{
          maxHeight: isOpen ? `${contentRef.current?.scrollHeight || 1000}px` : '0',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="mt-2 space-y-1 pl-4">{children}</div>
      </div>
    </div>
  );
}
