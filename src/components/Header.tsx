'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Github, Menu, Twitter, X } from 'lucide-react';

const navLinks = [
  { name: 'Overview', href: '#overview' },
  { name: 'Demo', href: '#demo' },
  { name: 'Features', href: '#features' },
  { name: 'Toolkit', href: '#cta' },
  { name: 'Accessibility', href: '#accessibility' },
  { name: 'Footer', href: '#footer' },
];

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com',
    icon: Github,
  },
  {
    name: 'X (Twitter)',
    href: 'https://twitter.com',
    icon: Twitter,
  },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = originalOverflow || '';
    }

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isMobileMenuOpen]);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? 'border-border/60 bg-background/80 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl'
          : 'border-transparent bg-background/20 backdrop-blur-md'
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 sm:px-10 md:px-16">
        <Link
          href={navLinks[0].href}
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground transition-transform hover:scale-105"
          onClick={closeMenu}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface font-bold">
            NI
          </span>
          <span className="hidden text-sm uppercase tracking-[0.35em] text-muted md:inline">
            Nebula Interface
          </span>
        </Link>

        <ul className="hidden items-center gap-6 text-sm text-muted md:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="rounded-md px-2 py-1 transition-colors hover:text-foreground focus-visible:text-foreground"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-transparent p-2 text-muted transition-colors hover:border-border hover:text-foreground focus-visible:border-border focus-visible:text-foreground"
              aria-label={name}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
          <a
            href="#cta"
            className="rounded-lg border border-accent bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-widest text-accent-foreground transition-transform hover:-translate-y-0.5 hover:bg-accent/90"
          >
            Get started
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-border bg-surface p-2 text-muted transition-colors hover:text-foreground focus-visible:text-foreground md:hidden"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={`md:hidden ${
          isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        } fixed inset-x-0 top-16 bottom-0 border-t border-border/60 bg-background/95 backdrop-blur-xl transition-all duration-300`}
      >
        <div className="flex h-full flex-col justify-between px-6 py-6">
          <ul className="space-y-2 text-base">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="block rounded-lg border border-transparent px-4 py-3 text-muted transition hover:border-border hover:text-foreground focus-visible:border-border focus-visible:text-foreground"
                  onClick={closeMenu}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-4 border-t border-border/60 pt-6 text-sm text-muted">
            <div className="flex items-center gap-4">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 transition hover:border-border hover:text-foreground focus-visible:border-border focus-visible:text-foreground"
                  aria-label={name}
                  onClick={closeMenu}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
            <a
              href="#cta"
              onClick={closeMenu}
              className="flex items-center justify-center rounded-lg border border-accent bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-widest text-accent-foreground transition hover:bg-accent/90"
            >
              Get started
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
