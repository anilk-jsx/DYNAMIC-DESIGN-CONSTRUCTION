import { useState } from 'react';
import { Link } from 'react-router-dom';
import Lightbox from '../components/Lightbox';
import PageMast from '../components/PageMast';
import { PORTFOLIO_GALLERY } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';

const CATEGORIES = ['All', 'Iconic & Concept', 'Themed & Rockwork', 'Water & Woodland'];

export default function ProjectsPage() {
  useDocumentTitle('Artistic Architecture, Themed Buildings & Construction Projects');
  const [activeCategory, setActiveCategory] = useState('All');
  const [preview, setPreview] = useState(null);

  const visibleProjects =
    activeCategory === 'All'
      ? PORTFOLIO_GALLERY
      : PORTFOLIO_GALLERY.filter((item) => item.category === activeCategory);

  return (
    <>
      <PageMast
        label="Projects & concepts"
        title="Artistic Architecture & Construction Portfolio"
        description="Explore conceptual visualisations, sculptural architectural studies, themed dwellings, and on-site rockwork and water-feature execution."
      />

      <section className="wrap section">
        <div className="filter-bar" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className="filter-pill"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery">
          {visibleProjects.map((item) => (
            <figure key={item.title} id={item.id}>
              <button
                type="button"
                className="img-trigger"
                aria-label={`View ${item.title}`}
                onClick={() =>
                  setPreview({
                    src: item.image,
                    alt: item.alt,
                    title: item.title,
                    subtitle: item.subtitle,
                  })
                }
              >
                <img
                  className={item.submitted ? 'submitted-image' : undefined}
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                />
              </button>
              <figcaption>
                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="callout">
          <h2>Ready to explore a custom concept?</h2>
          <Link className="button" to="/contact#brief">
            Start Your Project
          </Link>
        </div>
      </section>

      <Lightbox item={preview} onClose={() => setPreview(null)} />
    </>
  );
}
