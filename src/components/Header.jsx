import React, { useState } from 'react';

const NAV_ITEMS = [
  { href: '#packages', label: 'Packages' },
  { href: '#included', label: 'What’s included' },
  { href: '#how', label: 'How it works' },
  { href: '#branches', label: 'Branches' },
  { href: '#faq', label: 'FAQ' }
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="top">
      <div className="wrap nav">
        <a
          href="#top"
          aria-label="Fitness with Gomzi home"
          style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}
        >
          <img
            src="/logo.png"
            alt="Gomzi – Rapid Fitness Transformer"
            style={{ height: '44px', width: 'auto', display: 'block', objectFit: 'contain' }}
          />
        </a>

        <nav className="nav-links hide-sm" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="acts">
          <a
            className="btn btn-ghost hide-sm"
            href="tel:+918866842520"
            style={{ minHeight: '42px', padding: '0 16px' }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </svg>
            88668 42520
          </a>

          <a
            className="btn btn-primary"
            href="#book"
            style={{ minHeight: '42px', padding: '0 18px' }}
          >
            Book a check
          </a>

          <button
            type="button"
            className="nav-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      <nav className={`mobile-drawer${menuOpen ? ' is-open' : ''}`} aria-label="Mobile">
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a href="tel:+918866842520" onClick={() => setMenuOpen(false)} style={{ color: 'var(--deep)' }}>
          Call +91 88668 42520
        </a>
      </nav>
    </header>
  );
}
