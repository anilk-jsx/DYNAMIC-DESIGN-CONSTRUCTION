import { useState } from 'react';
import Lightbox from '../components/Lightbox';
import PageMast from '../components/PageMast';
import { LANDSCAPE_GALLERY, LANDSCAPE_SERVICES } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { assetUrl } from '../utils/assetUrl';

export default function LandscapePage() {
  useDocumentTitle('Creative Landscape & Outdoor Architectural Design');
  const [preview, setPreview] = useState(null);

  return (
    <>
      <PageMast
        label="Landscape & outdoor design"
        title="Tropical Landscapes & Forest Design"
        description="Landscape design plays an important role in defining the character and experience of a built environment. At Dynamic Design and Construction, we approach landscape development as an extension of architecture, integrating built structures, natural elements, artistic features, and outdoor spaces into a cohesive environment."
      />

      <section className="wrap section">
        <div className="feature">
          <img
            src={assetUrl('assets/garden-aerial.webp')}
            alt="Tropical garden concept with a pavilion, ponds and paths"
          />
          <div>
            <h2>Architecture and nature</h2>
            <p>
              Landscape design plays an important role in defining the character
              and experience of a built environment. At Dynamic Design and
              Construction, we approach landscape development as an extension of
              architecture, integrating built structures, natural elements,
              artistic features, and outdoor spaces into a cohesive environment.
            </p>
            <p>
              We plan tropical planting layers, shaded forest walks, outdoor
              gathering spaces and water features as part of the wider site
              design.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Landscape services</h2>
        <div className="grid">
          {LANDSCAPE_SERVICES.map((service) => (
            <article className="card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section" id="landscape-gallery">
        <h2>Landscape gallery</h2>
        <p>Design visualisations. Select an image to view it at full size.</p>
        <div className="gallery">
          {LANDSCAPE_GALLERY.map((item) => (
            <figure key={item.title}>
              <button
                type="button"
                className="img-trigger"
                aria-label={`View ${item.alt}`}
                onClick={() =>
                  setPreview({
                    src: item.fullImage || item.image,
                    alt: item.alt,
                    title: item.title,
                    subtitle: 'Landscape design visualisation',
                  })
                }
              >
                <img src={item.image} alt={item.alt} loading="lazy" />
              </button>
              <figcaption>
                <strong>{item.title}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap section" id="woodland-design-reference">
        <h2>Woodland design reference</h2>
        <div className="gallery">
          <figure>
            <button
              type="button"
              className="img-trigger"
              aria-label="View Woodland timber installation"
              onClick={() =>
                setPreview({
                  src: assetUrl('assets/woodland-timber-installation.jpg'),
                  alt: 'A circular timber sculpture framed by trees and stepped log seating',
                  title: 'Woodland timber installation',
                  subtitle: 'External design reference · Xiaohongshu ID 7411561700',
                })
              }
            >
              <img
                className="submitted-image"
                src={assetUrl('assets/woodland-timber-installation.jpg')}
                alt="A circular timber sculpture framed by trees and stepped log seating"
                loading="lazy"
              />
            </button>
            <figcaption>
              <strong>Woodland timber installation</strong>
              <span>External design reference · Xiaohongshu ID 7411561700</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <Lightbox item={preview} onClose={() => setPreview(null)} />
    </>
  );
}
