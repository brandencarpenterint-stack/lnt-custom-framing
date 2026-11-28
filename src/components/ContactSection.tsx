import { useEffect, useState } from 'react';
import {
  getConfirmedContactDetails,
  getQuoteMailtoHref,
  getTextQuoteHref,
  siteConfig,
  type InquiryService,
} from '../config/siteConfig';
import {
  CheckIcon,
  CopyIcon,
  InstagramIcon,
  MailIcon,
  MessageIcon,
} from './Icons';

interface ContactSectionProps {
  selectedService: InquiryService;
  onSelectService: (service: InquiryService) => void;
}

export function ContactSection({
  selectedService,
  onSelectService,
}: ContactSectionProps) {
  const { contact, business, framing } = siteConfig;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 3000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    setCopied(false);
  }, [selectedService]);

  if (!contact.enabled) return null;

  const isKidsService = selectedService === 'kids-name-frame';
  const confirmedDetails = getConfirmedContactDetails();
  const quoteMailtoHref = getQuoteMailtoHref(selectedService);
  const textQuoteHref = getTextQuoteHref(selectedService);
  const activeChecklist = isKidsService
    ? framing.kidsNameFrames.inquiryChecklist
    : contact.checklist;
  const activeStarterTemplate = isKidsService
    ? framing.kidsNameFrames.messageTemplate
    : contact.dmStarterTemplate;

  const handleCopyStarter = async () => {
    try {
      await navigator.clipboard.writeText(activeStarterTemplate);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id={contact.id}
      className="section section--ivory"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact__layout">
          <div>
            <p className="eyebrow">{contact.eyebrow}</p>
            <h2 id="contact-heading" className="section-heading">
              {contact.heading}
            </h2>
            <p className="section-intro">{contact.intro}</p>

            <div
              className="service-switcher"
              role="group"
              aria-label="Choose framing service for your inquiry"
            >
              <button
                type="button"
                className={`service-switcher__btn${!isKidsService ? ' is-active' : ''}`}
                aria-pressed={!isKidsService}
                onClick={() => onSelectService('general')}
              >
                General Framing
              </button>
              <button
                type="button"
                className={`service-switcher__btn${isKidsService ? ' is-active' : ''}`}
                aria-pressed={isKidsService}
                onClick={() => onSelectService('kids-name-frame')}
              >
                Custom Name Frames for Kids
              </button>
            </div>

            <div className="contact__checklist-block">
              <h3 className="contact__checklist-heading">
                {isKidsService
                  ? 'Custom Name Frame details to include'
                  : contact.checklistHeading}
              </h3>
              <ol className="checklist">
                {activeChecklist.map((item, idx) => (
                  <li key={item.title} className="checklist__item">
                    <span className="checklist__number" aria-hidden="true">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="checklist__title">{item.title}</p>
                      <p className="checklist__detail">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="contact-card" aria-label="Direct framing quote inquiry">
            <p className="eyebrow eyebrow--on-dark">
              {isKidsService ? 'Custom Name Frames for Kids' : business.cityStateFull}
            </p>
            <h3 className="contact-card__title">
              {isKidsService ? 'Request a Custom Name Frame' : 'Request a quote today'}
            </h3>
            <p className="contact-card__copy">
              Choose whichever way works best—send a pre-filled email, text{' '}
              {business.textContactName} directly, or message us on Instagram.
            </p>

            <div className="contact-card__cta">
              <a className="btn btn--brass contact-card__btn" href={quoteMailtoHref}>
                <MailIcon />
                <span>
                  {isKidsService
                    ? 'Email Custom Name Frame Request'
                    : contact.emailCtaLabel}
                </span>
              </a>

              <a className="btn btn--on-dark contact-card__btn" href={textQuoteHref}>
                <MessageIcon />
                <span>
                  Text {business.textContactName}: {business.textPhoneDisplay}
                </span>
              </a>

              <a
                className="contact-card__copy-btn contact-card__btn"
                href={business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon />
                <span>{contact.ctaLabel}</span>
              </a>

              <button
                type="button"
                className="contact-card__text-action"
                onClick={handleCopyStarter}
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>
                  {copied
                    ? contact.copyStarterSuccess
                    : isKidsService
                      ? 'Copy Custom Name Frame message template'
                      : contact.copyStarterLabel}
                </span>
              </button>
            </div>

            {copied && (
              <p className="contact-card__note" aria-live="polite">
                Starter note copied to clipboard.
              </p>
            )}

            <dl className="studio-details">
              {confirmedDetails
                .filter((detail) => detail.label !== 'Text Toni for a Quote')
                .map((detail) => (
                  <div key={detail.label} className="studio-details__item">
                    <dt className="studio-details__label">{detail.label}</dt>
                    <dd style={{ margin: 0 }}>
                      {detail.href ? (
                        <a
                          className="studio-details__value"
                          href={detail.label === 'Email' ? quoteMailtoHref : detail.href}
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <span className="studio-details__value">{detail.value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              <div className="studio-details__item">
                <dt className="studio-details__label">Instagram</dt>
                <dd style={{ margin: 0 }}>
                  <a
                    className="studio-details__value"
                    href={business.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {business.instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
