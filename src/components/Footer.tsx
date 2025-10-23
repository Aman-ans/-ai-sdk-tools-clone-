import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border pt-12 pb-8" role="contentinfo">
      <div className="flex flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <Image
            src="/logo.svg"
            alt="Nebula Interface Logo"
            width={48}
            height={48}
            className="opacity-90 transition-opacity hover:opacity-100"
            priority={false}
            loading="lazy"
          />
          <div className="space-y-2">
            <p className="text-base sm:text-lg font-semibold text-foreground">
              Nebula Interface
            </p>
            <p className="text-xs sm:text-sm text-muted max-w-xs sm:max-w-md px-4 sm:px-0">
              A dark, spacious foundation for immersive single-page experiences
            </p>
          </div>
        </div>
        
        <div className="flex flex-col items-center gap-3 text-xs text-muted">
          <a
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-foreground focus:text-foreground"
            aria-label="Powered by Vercel"
          >
            <span>Powered by</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 76 76"
              fill="currentColor"
              aria-hidden="true"
              role="img"
            >
              <title>Vercel</title>
              <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
            </svg>
            <span className="font-semibold">Vercel</span>
          </a>
          <p className="text-center px-4">
            &copy; {currentYear} Nebula Interface. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
