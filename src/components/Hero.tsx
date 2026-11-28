import { getQuoteMailtoHref, siteConfig } from '../config/siteConfig';

export function Hero() {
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
    </section>
  );
}
