import {
  getQuoteMailtoHref,
  getTextQuoteHref,
  siteConfig,
  type SectionNavLink,
} from '../config/siteConfig';

interface FooterProps {
  navLinks: SectionNavLink[];
}

export function Footer({ navLinks }: FooterProps) {
  const { business } = siteConfig;

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__name">{business.name}</p>
          <p className="site-footer__location">
            {business.cityState} ·{' '}
            <a className="site-footer__inline-link" href={getTextQuoteHref()}>
              Text {business.textContactName}: {business.textPhoneDisplay}
            </a>{' '}
            ·{' '}
            <a className="site-footer__inline-link" href={getQuoteMailtoHref()}>
              {business.email}
            </a>
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="site-footer__nav">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a className="site-footer__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                className="site-footer__link site-footer__link--instagram"
                href={business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram ({business.instagramHandle})
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
