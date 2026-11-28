import { Fragment } from 'react';
import { getQuoteMailtoHref, siteConfig } from '../config/siteConfig';

interface HeroProps {
  onSelectGalleryCategory?: (category: string) => void;
}

export function Hero({ onSelectGalleryCategory }: HeroProps) {
  const { hero, business } = siteConfig;
  const quoteMailtoHref = getQuoteMailtoHref();

  return (
    <section className="hero hero--cover" aria-labelledby="hero-heading">
      <h1 id="hero-heading" className="sr-only">
        {business.name} — Frame Your Game Day. {hero.supportingCopy}
      </h1>

      <div className="hero-cover__stage">
        <picture className="hero-cover__picture">
          <source srcSet={hero.imageWebpSrc} type="image/webp" />
          <img
            className="hero-cover__image"
            src={hero.imageSrc}
            alt={hero.imageAlt}
            width={hero.imageWidth}
            height={hero.imageHeight}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </picture>

        <a
          className="hero-cover__quote-hotspot"
          href={quoteMailtoHref}
          aria-label={`Request a Quote — send an email to ${business.email}`}
          title={`Request a Quote (${business.email})`}
        >
          <span className="sr-only">{hero.primaryCtaLabel}</span>
        </a>
      </div>

      <nav className="hero-specialty-strip" aria-label="Framing specialties">
        <div className="container">
          <ul className="hero-specialty-strip__list">
            {hero.specialtyStrip.map((item, index) => (
              <Fragment key={item.label}>
                {index > 0 && (
                  <li className="hero-specialty-strip__sep" aria-hidden="true">
                    ·
                  </li>
                )}
                <li className="hero-specialty-strip__item">
                  <a
                    className="hero-specialty-strip__link"
                    href={item.href}
                    onClick={() => {
                      if (item.galleryCategory && onSelectGalleryCategory) {
                        onSelectGalleryCategory(item.galleryCategory);
                      }
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              </Fragment>
            ))}
          </ul>
        </div>
      </nav>
    </section>
  );
}
