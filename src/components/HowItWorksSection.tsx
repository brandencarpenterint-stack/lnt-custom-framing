import { siteConfig, type ProcessStep } from '../config/siteConfig';
import { InstagramIcon } from './Icons';

export function HowItWorksSection() {
  const { framing, business } = siteConfig;
  if (!framing.enabled) return null;

  const steps: readonly ProcessStep[] = framing.process.steps;

  return (
    <section
      id="how-it-works"
      className="section section--charcoal"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className="process-dark__top">
          <div className="process-dark__header">
            <p className="eyebrow eyebrow--on-dark">{framing.process.eyebrow}</p>
            <h2 id="process-heading" className="section-heading section-heading--on-dark">
              {framing.process.heading}
            </h2>
          </div>

          <a
            className="btn btn--brass"
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
            <span>{framing.process.ctaLabel}</span>
          </a>
        </div>

        <ol className="process-dark__steps">
          {steps.map((step) => (
            <li key={step.number} className="process-dark__card">
              <h3 className="process-dark__title">
                <span className="process-dark__number">{step.number}</span>
                <span className="process-dark__sep" aria-hidden="true">
                  ·
                </span>
                <span>{step.title}</span>
              </h3>
              <p className="process-dark__description">{step.description}</p>

              <div className="process-dark__example">
                <p className="process-dark__example-label">{step.exampleLabel}</p>
                <blockquote className="process-dark__example-quote">
                  {step.exampleQuote}
                </blockquote>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
