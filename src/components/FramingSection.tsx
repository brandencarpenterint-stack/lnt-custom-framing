import { useEffect, useState } from 'react';
import { siteConfig, type InquiryService } from '../config/siteConfig';
import { ArrowRightIcon, CheckIcon, CopyIcon, InstagramIcon } from './Icons';

interface FramingSectionProps {
  onRequestKidsNameFrame: () => void;
  onSelectService?: (service: InquiryService) => void;
}

export function FramingSection({
  onRequestKidsNameFrame,
  onSelectService,
}: FramingSectionProps) {
  const { framing, business } = siteConfig;
  const [templateCopied, setTemplateCopied] = useState(false);
  const [templateOpen, setTemplateOpen] = useState(false);

  useEffect(() => {
    if (!templateCopied) return;
    const timer = window.setTimeout(() => setTemplateCopied(false), 3000);
    return () => window.clearTimeout(timer);
  }, [templateCopied]);

  if (!framing.enabled) return null;

  const kids = framing.kidsNameFrames;

  const handleCopyKidsTemplate = async () => {
    try {
      await navigator.clipboard.writeText(kids.messageTemplate);
      setTemplateCopied(true);
    } catch {
      setTemplateCopied(false);
    }
  };

  return (
    <section
      id={framing.id}
      className="section section--warm"
      aria-labelledby="framing-heading"
    >
      <div className="container">
        {/* Compact What We Frame studio strip */}
        <div className="framing__top">
          <div className="framing__header">
            <p className="eyebrow">{framing.eyebrow}</p>
            <h2 id="framing-heading" className="section-heading">
              {framing.heading}
            </h2>
          </div>
          <p className="framing__intro-compact">{framing.intro}</p>
        </div>

        <div className="framing__strip">
          {framing.categories.map((category) => (
            <article key={category.id} className="framing-pill-card">
              <div className="framing-pill-card__head">
                <span className="framing-card__index" aria-hidden="true">
                  {category.index}
                </span>
                <h3 className="framing-pill-card__title">{category.title}</h3>
              </div>
              <p className="framing-pill-card__description">{category.description}</p>
            </article>
          ))}
        </div>

        {/* Editorial "Frame It For..." gift & occasion strip */}
        <div className="occasions-strip" aria-label="Popular occasions to frame for">
          <span className="occasions-strip__label">{framing.occasions.label}</span>
          <ul className="occasions-strip__list">
            {framing.occasions.items.map((item) => (
              <li key={item.label}>
                <a
                  className="occasions-strip__tag"
                  href="#contact"
                  onClick={() => {
                    if (item.service === 'kids-name-frame') {
                      onRequestKidsNameFrame();
                    } else {
                      onSelectService?.(item.service);
                    }
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Sleek Custom Name Frames for Kids spotlight card */}
        <div
          id={kids.id}
          className="kids-card"
          aria-labelledby="kids-name-frames-heading"
        >
          <figure className="kids-card__media">
            <picture>
              <source srcSet={kids.image.webpSrc} type="image/webp" />
              <img
                className="kids-card__image"
                src={kids.image.src}
                alt={kids.image.alt}
                width={kids.image.width}
                height={kids.image.height}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <figcaption className="kids-card__caption">
              <span>{kids.exampleFront}</span>
              <span>{kids.exampleBack}</span>
            </figcaption>
          </figure>

          <div className="kids-card__content">
            <div>
              <p className="eyebrow">{kids.eyebrow}</p>
              <h3 id="kids-name-frames-heading" className="kids-card__heading">
                {kids.heading}
              </h3>
              <p className="kids-card__body">{kids.body}</p>
            </div>

            <div className="kids-card__cta-col">
              <a
                className="btn btn--primary kids-card__primary-btn"
                href="#contact"
                onClick={onRequestKidsNameFrame}
              >
                <span>{kids.ctaLabel}</span>
                <ArrowRightIcon />
              </a>

              <div className="kids-card__utility-row">
                <a
                  className="kids-card__text-link"
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon />
                  <span>{kids.instagramLinkLabel}</span>
                </a>

                <button
                  type="button"
                  className="kids-card__text-link"
                  onClick={handleCopyKidsTemplate}
                >
                  {templateCopied ? <CheckIcon /> : <CopyIcon />}
                  <span>
                    {templateCopied ? kids.templateCopiedLabel : 'Copy DM template'}
                  </span>
                </button>

                <button
                  type="button"
                  className="kids-card__text-link kids-card__text-link--muted"
                  aria-expanded={templateOpen}
                  aria-controls="kids-dm-template-preview"
                  onClick={() => setTemplateOpen((open) => !open)}
                >
                  {templateOpen ? 'Hide template' : 'View template'}
                </button>
              </div>

              {templateOpen && (
                <pre id="kids-dm-template-preview" className="kids-card__template-preview">
                  {kids.messageTemplate}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
