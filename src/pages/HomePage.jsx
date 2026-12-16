import { Link } from 'react-router-dom';
import { EXPERTISE_ITEMS } from '../data/siteData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { assetUrl } from '../utils/assetUrl';

export default function HomePage() {
  useDocumentTitle('Dynamic Design and Construction | Artistic Architecture & Engineering');

  return (
    <>
      <section className="home-hero">
        <img
          src={assetUrl('assets/eagle-front.webp')}
          alt="Eagle House concept with a sweeping wing-shaped roof"
          fetchPriority="high"
        />
        <div className="wrap hero-copy">
          <h1>Where Art Meets Engineering &amp; Construction</h1>
          <p>Transforming imagination into architectural reality.</p>
          <div className="actions">
            <Link className="button" to="/projects">
              Explore Our Projects
            </Link>
            <a className="button secondary" href="#expertise">
              Discover Our Expertise
            </a>
          </div>
        </div>
        <span className="credit">Eagle House · Design concept</span>
      </section>

      <section className="wrap section">
        <div className="intro-grid">
          <h2>From artistic concept to construction</h2>
          <div>
            <p>
              Dynamic Design and Construction Pvt. Ltd. is an India-based company
              specializing in architectural design, engineering consultancy,
              artistic construction, and integrated design-and-build solutions.
            </p>
            <p>
              Our work focuses on transforming creative ideas into distinctive
              architectural environments through a combination of artistic vision,
              technical knowledge, and construction expertise. We approach every
              project as an opportunity to explore new architectural possibilities
              while maintaining a practical understanding of structural systems,
              materials, construction techniques, and project requirements.
            </p>
            <p>
              Whether developing an artistic landmark, a themed building, a
              sculptural architectural feature, or a contemporary structure, our
              objective is to achieve an effective balance between aesthetics,
              functionality, engineering, and constructability.
            </p>
            <Link className="text-link" to="/about">
              About Dynamic Design →
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap section" id="expertise">
        <h2>Our expertise</h2>
        <div className="service-grid">
          {EXPERTISE_ITEMS.map((item) => (
            <Link className="service" key={item.title} to={item.to}>
              <img src={item.image} alt={item.alt} loading="lazy" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span aria-hidden="true">↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="feature">
          <img
            src={assetUrl('assets/eagle-close.webp')}
            alt="Close view of the eagle sculpture and wing-shaped roof"
            loading="lazy"
          />
          <div>
            <p className="label">Featured concept</p>
            <h2>Eagle House</h2>
            <p>
              The Eagle House design explores the integration of sculptural
              expression with contemporary architectural form. Inspired by the
              powerful visual identity of an eagle, the concept features expansive
              wing-like roof structures, flowing architectural geometry, and a
              dramatic central sculptural composition.
            </p>
            <p>
              The architectural arrangement combines expressive roof forms with
              glazed building elements and an integrated landscape setting. The
              design demonstrates how nature-inspired artistic concepts can
              influence architectural identity and spatial experience.
            </p>
            <Link className="button" to="/projects#eagle-house">
              View Eagle House
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="callout">
          <h2>Have a project in mind?</h2>
          <Link className="button" to="/contact#brief">
            Start Your Project
          </Link>
        </div>
      </section>
    </>
  );
}
