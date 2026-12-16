import { useState } from 'react';
import Lightbox from '../components/Lightbox';
import PageMast from '../components/PageMast';
import {
  THEMED_CAPABILITIES,
  THEMED_PROJECTS,
  THEMED_SKETCHES,
} from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function ThemedBuildsPage() {
  useDocumentTitle('Artistic & Themed Building Design and Construction');
  const [preview, setPreview] = useState(null);

  return (
    <>
      <PageMast
        title="Artistic & Themed Construction"
        description="At Dynamic Design and Construction, artistic construction represents the intersection of architecture, sculpture, engineering, and craftsmanship. We focus on creating distinctive environments where buildings become artistic expressions and architectural structures become memorable experiences."
      />

      <section className="wrap section" id="specialties">
        <h2>Themed building designs</h2>
        <div className="grid two">
          {THEMED_PROJECTS.map((project) => (
            <article className="project" key={project.id}>
              <figure>
                <button
                  type="button"
                  className="img-trigger"
                  aria-label={`View ${project.title}`}
                  onClick={() =>
                    setPreview({
                      src: project.image,
                      alt: project.alt,
                      title: project.title,
                      subtitle: project.caption,
                    })
                  }
                >
                  <img src={project.image} alt={project.alt} loading="lazy" />
                </button>
                <figcaption>
                  <strong>{project.title}</strong>
                  <span>{project.caption}</span>
                </figcaption>
              </figure>
              <div>
                <p>{project.description}</p>
                {project.extraImage ? (
                  <p>
                    <button
                      type="button"
                      className="button secondary"
                      onClick={() =>
                        setPreview({
                          src: project.extraImage.src,
                          alt: project.extraImage.title,
                          title: project.extraImage.title,
                          subtitle: 'Concept elevation',
                        })
                      }
                    >
                      {project.extraImage.label}
                    </button>
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2>What we design and build</h2>
        <div className="grid two">
          {THEMED_CAPABILITIES.map((cap) => (
            <article className="card" key={cap.title}>
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
              <ul>
                {cap.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {cap.note ? <p className="note">{cap.note}</p> : null}
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section" id="additional-design-views">
        <h2>Sketches and design views</h2>
        <div className="gallery grid two">
          {THEMED_SKETCHES.map((sketch) => (
            <figure key={sketch.title}>
              <button
                type="button"
                className="img-trigger"
                aria-label={`View ${sketch.title}`}
                onClick={() =>
                  setPreview({
                    src: sketch.image,
                    alt: sketch.alt,
                    title: sketch.title,
                    subtitle: sketch.subtitle,
                  })
                }
              >
                <img
                  className={sketch.submitted ? 'submitted-image' : undefined}
                  src={sketch.image}
                  alt={sketch.alt}
                  loading="lazy"
                />
              </button>
              <figcaption>
                <strong>{sketch.title}</strong>
                <span>{sketch.subtitle}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Lightbox item={preview} onClose={() => setPreview(null)} />
    </>
  );
}
