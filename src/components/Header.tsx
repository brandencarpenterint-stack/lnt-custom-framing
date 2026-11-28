import { useEffect, useState } from 'react';
import {
  getQuoteMailtoHref,
  getTextQuoteHref,
  siteConfig,
  type SectionNavLink,
} from '../config/siteConfig';
import { CloseIcon, MenuIcon, MessageIcon } from './Icons';

interface HeaderProps {
  navLinks: SectionNavLink[];
}

export function Header({ navLinks }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`site-header site-header--over-hero${
        scrolled || menuOpen ? ' is-scrolled' : ''
      }`}
      id="top"
    >
      <div className="container site-header__inner">
        <a
          className="wordmark wordmark--on-dark"
          href="#top"
          aria-label={`${siteConfig.business.name} — Back to top`}
        >
          <span className="wordmark__mark">{siteConfig.business.wordmark}</span>
          <span className="wordmark__divider" aria-hidden="true" />
          <span className="wordmark__sub">{siteConfig.business.wordmarkSubtitle}</span>
        </a>

        <div className="header-actions">
          <nav className="desktop-nav" aria-label="Primary navigation">
            <ul className="desktop-nav__list">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a className="desktop-nav__link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {siteConfig.contact.enabled && (
            <>
              <a
                className="btn btn--brass btn--compact header-cta--mobile"
                href={getTextQuoteHref()}
                aria-label={`Text ${siteConfig.business.textContactName} at ${siteConfig.business.textPhoneDisplay} for a quote`}
              >
                <MessageIcon />
                <span>Text {siteConfig.business.textContactName}</span>
              </a>

              <a
                className="btn btn--brass btn--compact header-cta--desktop"
                href={getQuoteMailtoHref()}
              >
                {siteConfig.header.inquiryCtaLabel}
              </a>
            </>
          )}

          {navLinks.length > 0 && (
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          )}
        </div>
      </div>

      {menuOpen && navLinks.length > 0 && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <div className="container">
            <ul className="mobile-nav__list">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    className="mobile-nav__link"
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
