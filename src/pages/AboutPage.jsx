import PageMast from '../components/PageMast';
import {
  ABOUT_VALUES,
  MISSION_POINTS,
  PROJECT_SECTORS,
  WHY_WORK_WITH_US,
} from '../data/siteData';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function AboutPage() {
  useDocumentTitle('About Dynamic Design and Construction Pvt. Ltd.');

  return (
    <>
      <PageMast
        label="About us"
        title="Creative design. Practical engineering."
        description="Dynamic Design and Construction Pvt. Ltd. is an architectural design, engineering consultancy, and construction company based in India. We specialize in developing distinctive architectural environments where artistic expression, engineering principles, and construction technology come together."
      />

      <section className="wrap section">
        <div className="prose">
          <p>
            Our approach is founded on the belief that architecture should not
            be limited to conventional shapes, forms, and construction methods.
            Instead, architecture should inspire creativity, respond to its
            surroundings, and provide meaningful experiences for the people who
            interact with it.
          </p>
          <p>
            We focus particularly on projects requiring innovative architectural
            forms, themed construction, sculptural structures, customized building
            features, and integrated landscape environments. By combining creative
            design thinking with engineering coordination and construction
            planning, we aim to bridge the gap between ambitious architectural
            concepts and their practical realization.
          </p>
        </div>
      </section>

      <section className="wrap section">
        <h2>Vision and mission</h2>
        <div className="grid two">
          <article className="card">
            <h3>Our Vision</h3>
            <p>
              To redefine architectural possibilities by integrating art,
              engineering, and construction into extraordinary built environments.
              We aspire to contribute to a future where architectural creativity
              and technical innovation work together to create distinctive,
              sustainable, and meaningful spaces.
            </p>
          </article>
          <article className="card">
            <h3>Our Mission</h3>
            <ul>
              {MISSION_POINTS.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="wrap section">
        <h2>How we work</h2>
        <div className="grid">
          {ABOUT_VALUES.map((item) => (
            <article className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2>Why work with us?</h2>
        <div className="grid">
          {WHY_WORK_WITH_US.map((item) => (
            <article className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2>Where we can help</h2>
        <p>Our services can be applied across these project sectors.</p>
        <div className="grid">
          {PROJECT_SECTORS.map((sector) => (
            <article className="card" key={sector.title}>
              <h3>{sector.title}</h3>
              <p>{sector.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
