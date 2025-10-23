'use client';

import { KeyboardEvent, useRef, useState } from 'react';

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

  const toggle = () => setIsOpen((previous) => !previous);
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case 'Enter':
      case ' ': {
        event.preventDefault();
        toggle();
        break;
      }
      case 'ArrowRight': {
        event.preventDefault();
        open();
        break;
      }
      case 'ArrowLeft': {
        event.preventDefault();
        close();
        break;
      }
      default:
        break;
    }
  };

  return (
    <div
      className="animate-fade-in border-l-2 border-border pl-4"
      style={{ animationDelay: `${delay}ms` }}
    >
      <button
        type="button"
        onClick={toggle}
        onKeyDown={handleKeyDown}
        aria-expanded={isOpen}
        aria-controls={`panel-${title}`}
        className="flex w-full items-center gap-2 rounded px-1 py-1 text-left text-sm text-muted transition-colors hover:text-foreground focus-visible:text-foreground"
      >
        <span
          className="inline-block transition-transform"
          style={{ transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}
          aria-hidden="true"
        >
          ▸
        </span>
        <span>{title}</span>
      </button>
      <div
        id={`panel-${title}`}
        ref={contentRef}
        className="overflow-hidden transition-all duration-300"
        style={{
          maxHeight: isOpen ? `${contentRef.current?.scrollHeight ?? 1000}px` : '0',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="mt-2 space-y-1 pl-4">{children}</div>
      </div>
    </div>
  );
}
