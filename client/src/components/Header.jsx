import { useState } from 'react'
import Button from './Button'

const navLinks = [
  { href: '#cbc-overview', label: 'CBC Overview' },
  { href: '#grade-levels', label: 'Grade Levels' },
  { href: '#admissions', label: 'Admissions' },
  { href: '#fees', label: 'Fees' },
  { href: '#contact', label: 'Contact' },
]

const linkClasses =
  'font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline">
      <div className="max-w-7xl mx-auto px-md sm:px-lg h-20 flex items-center justify-between gap-md">
        <a
          href="#"
          onClick={closeMenu}
          aria-label="Mavuno School home"
          className="flex items-center gap-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <div className="w-10 h-10 rounded bg-primary flex items-center justify-center text-on-primary shrink-0">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">eco</span>
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-on-surface leading-tight">Mavuno School</span>
            <span className="font-caption text-caption text-muted hidden sm:block">Nairobi · CBC Accredited</span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-lg xl:gap-xl">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={linkClasses}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-sm shrink-0">
          <span className="hidden sm:inline-flex">
            <Button
              variant="secondary"
              href="../login/Login.html"
              className="px-md"
              aria-label="Parent Login"
            >
              Parent Login
            </Button>
          </span>
          <span className="hidden sm:inline-flex">
            <Button variant="primary" href="../parent-registration/ParentRegistration.html">
              Apply Now
            </Button>
          </span>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-outline text-on-surface hover:bg-surface-variant transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-outline bg-surface">
          <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-lg py-md flex flex-col gap-xs">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="font-label text-label-lg text-on-surface hover:text-primary hover:bg-surface-variant rounded px-sm py-sm transition-colors duration-state-change ease-state-change"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-sm pt-md mt-xs border-t border-outline">
              <Button variant="primary" href="../parent-registration/ParentRegistration.html" className="w-full">
                Apply Now
              </Button>
              <Button variant="secondary" href="../login/Login.html" className="w-full">
                Parent Login
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
