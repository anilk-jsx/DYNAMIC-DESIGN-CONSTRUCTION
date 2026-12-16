import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import PageMast from '../components/PageMast';
import {
  ENGINEERING_DISCIPLINES,
  MATERIAL_SYSTEMS,
} from '../data/engineeringData';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { assetUrl } from '../utils/assetUrl';

const BENTO_VARIANTS = {
  concept: 'bento-tile--wide bento-tile--light',
  consultancy: 'bento-tile--compact bento-tile--forest',
  coordination: 'bento-tile--compact bento-tile--sage',
  'complex-forms': 'bento-tile--wide bento-tile--light',
};

export default function EngineeringPage() {
  useDocumentTitle('Architectural Design & Engineering Consultancy in India');
  const { hash } = useLocation();
  const [activeMaterialId, setActiveMaterialId] = useState(
    MATERIAL_SYSTEMS[0].id
  );
  const [focusedTileId, setFocusedTileId] = useState(() =>
    hash === '#consultancy' ? 'consultancy' : null
  );

  const activeMaterial =
    MATERIAL_SYSTEMS.find((m) => m.id === activeMaterialId) ||
    MATERIAL_SYSTEMS[0];

  return (
    <>
      <PageMast
        label="Architecture & engineering"
        title="Engineering Imagination into Reality"
        description="Our engineering consultancy approach focuses on developing technically feasible solutions that preserve architectural intent while addressing structural performance, functionality, safety, and constructability. Successful projects require close coordination between architectural design and engineering development."
      />

      <section className="wrap section">
        <div className="feature engineering-feature">
          <img
            src={assetUrl('assets/hero.webp')}
            alt="Architectural visualisation of a contemporary building with a cantilevered glazed frontage"
            width="1536"
            height="1024"
          />
          <div>
            <h2>Design and engineering services</h2>
            <p>
              We coordinate the geometry, structural system, building services
              and construction methods so the approved design can be carried
              through to site.
            </p>
          </div>
        </div>

        <div className="bento-header">
          <div>
            <p className="label">Architectural &amp; engineering features</p>
            <p className="bento-lead">
              Four integrated disciplines structured from initial spatial
              concept to complex structural detailing.
            </p>
          </div>
        </div>

        <div className="bento-grid">
          {ENGINEERING_DISCIPLINES.map((discipline) => {
            const variantClass =
              BENTO_VARIANTS[discipline.id] || 'bento-tile--light';
            const isHighlighted = focusedTileId === discipline.id;

            return (
              <article
                key={discipline.id}
                id={discipline.id === 'consultancy' ? 'consultancy' : undefined}
                className={`bento-tile ${variantClass}${
                  isHighlighted ? ' is-highlighted' : ''
                }`}
                onMouseEnter={() => setFocusedTileId(discipline.id)}
                onMouseLeave={() => setFocusedTileId(null)}
              >
                <div className="bento-top">
                  <span className="bento-num">{discipline.number}</span>
                  <span className="bento-tag">{discipline.tag}</span>
                </div>

                <h3>{discipline.title}</h3>
                <p className="bento-desc">{discipline.description}</p>

                <div className="bento-focus">
                  <strong>Focus:</strong> {discipline.focusOutcome}
                </div>

                <ul className="bento-list">
                  {discipline.capabilities.map((cap, idx) => (
                    <li className="bento-chip" key={cap}>
                      <span className="bento-chip-idx">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                {discipline.complianceNote ? (
                  <p className="bento-compliance">{discipline.complianceNote}</p>
                ) : null}
              </article>
            );
          })}
        </div>

        <p className="note">
          Appropriately qualified professionals undertake or approve structural
          calculations, certifications and statutory submissions as required.
        </p>
      </section>

      <section className="wrap section">
        <h2>Materials and fabrication options</h2>
        <div className="prose">
          <p>
            Artistic and unconventional architectural structures require careful
            consideration of construction materials and fabrication techniques.
            Material selection affects form, structural performance, durability,
            appearance, and maintainability.
          </p>
        </div>

        <div
          className="mat-tabs"
          role="tablist"
          aria-label="Material and fabrication systems"
        >
          {MATERIAL_SYSTEMS.map((mat) => {
            const isSelected = mat.id === activeMaterial.id;
            return (
              <button
                key={mat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`mat-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveMaterialId(mat.id)}
              >
                <span className="mat-tab-code">{mat.code}</span>
                <span>{mat.name}</span>
              </button>
            );
          })}
        </div>

        <div className="mat-stage" role="tabpanel" aria-label={activeMaterial.name}>
          <div className="mat-stage-main">
            <p className="label">{activeMaterial.role}</p>
            <h3>{activeMaterial.name}</h3>
            <p>{activeMaterial.summary}</p>
          </div>
          <div className="mat-stage-specs">
            <div className="mat-spec-box">
              <strong>Typical Applications</strong>
              <span>{activeMaterial.applications}</span>
            </div>
            <div className="mat-spec-box">
              <strong>Performance Profile</strong>
              <span>{activeMaterial.strengths}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
