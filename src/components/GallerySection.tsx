import { useEffect, useMemo, useRef, useState } from 'react';
import { siteConfig, type GalleryProject } from '../config/siteConfig';
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from './Icons';

interface GallerySectionProps {
  activeCategory?: string;
  onSelectCategory?: (category: string) => void;
}

export function GallerySection({
  activeCategory: controlledCategory,
  onSelectCategory,
}: GallerySectionProps = {}) {
  const { gallery, business } = siteConfig;
  const [localCategory, setLocalCategory] = useState<string>(gallery.allFilterLabel);
  const activeCategory = controlledCategory ?? localCategory;
  const setActiveCategory = (category: string) => {
    setLocalCategory(category);
    onSelectCategory?.(category);
  };
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Safeguard: keep the hero image out of the project gallery.
  const approvedProjects: GalleryProject[] = useMemo(
    () =>
      gallery.projects.filter(
        (project) => !project.src.toLowerCase().includes('lnt-hero')
      ),
    [gallery.projects]
  );

  const filterCategories = useMemo(() => {
    const unique = new Set<string>();
    for (const project of approvedProjects) {
      if (project.category) unique.add(project.category);
    }
    return unique.size > 1 ? [gallery.allFilterLabel, ...Array.from(unique)] : [];
  }, [approvedProjects, gallery.allFilterLabel]);

  const isAllView = activeCategory === gallery.allFilterLabel;

  const filteredProjects = useMemo(() => {
    if (isAllView) return approvedProjects;
    return approvedProjects.filter((project) => project.category === activeCategory);
  }, [approvedProjects, activeCategory, isAllView]);

  const canExpand =
    isAllView && filteredProjects.length > gallery.initialVisibleCount;

  const visibleProjects = useMemo(() => {
    if (canExpand && !showAll) {
      return filteredProjects.slice(0, gallery.initialVisibleCount);
    }
    return filteredProjects;
  }, [filteredProjects, canExpand, showAll, gallery.initialVisibleCount]);

  const remainingCount = filteredProjects.length - visibleProjects.length;

  const activeProject =
    lightboxIndex !== null ? visibleProjects[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx + 1) % visibleProjects.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((idx) =>
          idx === null
            ? null
            : (idx - 1 + visibleProjects.length) % visibleProjects.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, visibleProjects.length]);

  if (!gallery.enabled) return null;

  return (
    <section
      id={gallery.id}
      className="section section--ivory"
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="gallery__top">
          <div className="gallery__header">
            <p className="eyebrow">{gallery.eyebrow}</p>
            <h2 id="gallery-heading" className="section-heading">
              {gallery.heading}
            </h2>
            <p className="section-intro">{gallery.intro}</p>
          </div>

          {filterCategories.length > 0 && (
            <div
              className="gallery__filters"
              role="group"
              aria-label="Filter gallery by framing category"
            >
              {filterCategories.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    className={`gallery__filter-btn${isActive ? ' is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {approvedProjects.length === 0 ? (
          <div className="gallery__empty">
            <div className="gallery__empty-rule" aria-hidden="true" />
            <p className="gallery__empty-text">{gallery.emptyNote}</p>
            <div className="gallery__empty-action">
              <a
                className="gallery__instagram-link"
                href={business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{gallery.emptyCtaLabel}</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        ) : (
          <>
            <div
              className={`gallery__grid${
                visibleProjects.length === 1 ? ' gallery__grid--single' : ''
              }`}
            >
              {visibleProjects.map((project, index) => {
                const isWideRow = isAllView && Boolean(project.wide);
                const isSpotlight = isAllView && Boolean(project.spotlight);
                const isCompact = isAllView && Boolean(project.compact);

                return (
                  <figure
                    key={project.id}
                    className={`gallery-piece gallery-piece--${project.orientation}${
                      isWideRow ? ' gallery-piece--wide' : ''
                    }${isSpotlight ? ' gallery-piece--spotlight' : ''}${
                      isCompact ? ' gallery-piece--compact' : ''
                    }`}
                  >
                    <button
                      type="button"
                      className="gallery-piece__trigger"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`Inspect larger photo: ${project.caption}`}
                    >
                      <div className="gallery-piece__mat">
                        <div className="gallery-piece__frame">
                          <picture>
                            {project.webpSrc && (
                              <source srcSet={project.webpSrc} type="image/webp" />
                            )}
                            <img
                              className="gallery-piece__image"
                              src={project.src}
                              alt={project.alt}
                              width={project.width}
                              height={project.height}
                              loading="lazy"
                              decoding="async"
                            />
                          </picture>
                        </div>
                      </div>
                    </button>

                    <figcaption className="gallery-piece__caption">
                      {project.category && (
                        <span className="gallery-piece__category">
                          {project.category}
                        </span>
                      )}
                      <span className="gallery-piece__text">{project.caption}</span>
                      {project.frameStyle && (
                        <span className="gallery-piece__style">{project.frameStyle}</span>
                      )}
                    </figcaption>
                  </figure>
                );
              })}
            </div>

            {canExpand && (
              <div className="gallery__expand-wrap">
                <button
                  type="button"
                  className="btn btn--subtle gallery__expand-btn"
                  aria-expanded={showAll}
                  onClick={() => setShowAll((prev) => !prev)}
                >
                  {showAll
                    ? 'Show fewer pieces'
                    : `View all ${filteredProjects.length} pieces (+${remainingCount} more)`}
                </button>
              </div>
            )}

            <div className="gallery__footer">
              <p className="gallery__footer-note">{gallery.footerPrompt}</p>
              <a
                className="gallery__instagram-link"
                href={business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{gallery.emptyCtaLabel}</span>
                <ArrowRightIcon />
              </a>
            </div>
          </>
        )}
      </div>

      {activeProject && lightboxIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setLightboxIndex(null);
            }
          }}
        >
          <div className="lightbox__panel">
            <div className="lightbox__toolbar">
              <span className="lightbox__counter">
                {lightboxIndex + 1} / {visibleProjects.length}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                className="lightbox__icon-btn"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="lightbox__stage">
              {visibleProjects.length > 1 && (
                <button
                  type="button"
                  className="lightbox__nav lightbox__nav--prev"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visibleProjects.length) %
                        visibleProjects.length
                    )
                  }
                  aria-label="Previous framing photo"
                >
                  <ChevronLeftIcon />
                </button>
              )}

              <picture className="lightbox__picture">
                {activeProject.webpSrc && (
                  <source srcSet={activeProject.webpSrc} type="image/webp" />
                )}
                <img
                  className="lightbox__image"
                  src={activeProject.src}
                  alt={activeProject.alt}
                  width={activeProject.width}
                  height={activeProject.height}
                />
              </picture>

              {visibleProjects.length > 1 && (
                <button
                  type="button"
                  className="lightbox__nav lightbox__nav--next"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % visibleProjects.length)
                  }
                  aria-label="Next framing photo"
                >
                  <ChevronRightIcon />
                </button>
              )}
            </div>

            <div className="lightbox__details">
              <div>
                {activeProject.category && (
                  <p className="lightbox__category">{activeProject.category}</p>
                )}
                <p id="lightbox-caption" className="lightbox__caption">
                  {activeProject.caption}
                </p>
                {activeProject.frameStyle && (
                  <p className="lightbox__style">{activeProject.frameStyle}</p>
                )}
              </div>

              <a
                className="btn btn--on-dark btn--compact"
                href="#contact"
                onClick={() => setLightboxIndex(null)}
              >
                <span>Ask about a similar frame</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
