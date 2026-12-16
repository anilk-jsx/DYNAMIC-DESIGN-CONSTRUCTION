import { useState } from 'react';
import PageMast from '../components/PageMast';
import { COMPANY_INFO, FAQ_ITEMS } from '../data/siteData';
import useDocumentTitle from '../hooks/useDocumentTitle';

const INITIAL_FORM = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  location: '',
  projectType: '',
  budget: '',
  timeline: '',
  description: '',
};

export default function ContactPage() {
  useDocumentTitle('Contact Dynamic Design and Construction Pvt. Ltd.');
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [statusMessage, setStatusMessage] = useState('');

  function updateField(field) {
    return (event) => {
      setFormState((prev) => ({ ...prev, [field]: event.target.value }));
    };
  }

  function buildBriefText() {
    const entries = [
      ['Full name', formState.fullName],
      ['Company', formState.company],
      ['Email', formState.email],
      ['Phone', formState.phone],
      ['Project location', formState.location],
      ['Project type', formState.projectType],
      ['Estimated budget', formState.budget],
      ['Timeline', formState.timeline],
      ['Project description', formState.description],
    ];

    const lines = entries
      .filter(([, value]) => value.trim())
      .map(([label, value]) => `${label}: ${value.trim()}`);

    return ['PROJECT INQUIRY', COMPANY_INFO.name, '', ...lines].join('\r\n');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const brief = buildBriefText();
    const action = event.nativeEvent.submitter?.value;

    if (action !== 'download') {
      setStatusMessage(
        'Review your draft, attach any drawings and send it from your email application.'
      );
      window.location.href = `mailto:${COMPANY_INFO.email}?subject=Project%20inquiry&body=${encodeURIComponent(
        brief
      )}`;
      return;
    }

    const url = URL.createObjectURL(
      new Blob([brief], { type: 'text/plain;charset=utf-8' })
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = 'dynamic-design-project-brief.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatusMessage('Your project brief download has started.');
  }

  return (
    <>
      <PageMast
        label="Contact"
        title="Let’s Create Something Extraordinary"
        description="Whether you are planning a distinctive architectural development, an artistic building, a themed environment, or a specialized construction project, Dynamic Design and Construction welcomes the opportunity to understand your vision."
      />

      <section className="wrap section" id="contact">
        <div className="intro-grid">
          <div>
            <h2>Tell us about your project</h2>
            <p>
              Whether you are planning a distinctive architectural development, an
              artistic building, a themed environment, or a specialized
              construction project, Dynamic Design and Construction welcomes the
              opportunity to understand your vision.
            </p>
            <p>
              Share your ideas, design requirements, or project concept with us.
              Together, we can explore how creativity, architecture, engineering,
              and construction can transform your vision into reality.
            </p>
            <a className="button" href="#brief">
              Prepare an Inquiry
            </a>
          </div>

          <div className="contact-card">
            <h2 className="section-subtitle">Registered address</h2>
            <address>
              {COMPANY_INFO.registeredAddress.map((line, index) => (
                <span key={line}>
                  {line}
                  {index < COMPANY_INFO.registeredAddress.length - 1 ? <br /> : null}
                </span>
              ))}
            </address>

            <h2 className="section-subtitle">Office address</h2>
            <address>
              {COMPANY_INFO.officeAddress.map((line, index) => (
                <span key={line}>
                  {line}
                  {index < COMPANY_INFO.officeAddress.length - 1 ? <br /> : null}
                </span>
              ))}
            </address>

            <a href={COMPANY_INFO.mapsUrl} target="_blank" rel="noreferrer">
              Find the SS Plaza office on Google Maps
            </a>

            <h2 className="section-subtitle">Email</h2>
            <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
            <p className="cin">CIN {COMPANY_INFO.cin}</p>
          </div>
        </div>
      </section>

      <section className="wrap section" id="brief">
        <h2>Project inquiry form</h2>
        <p>Prepare an email to our team or download a copy of your brief.</p>

        <form id="project-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              name="Full name"
              autoComplete="name"
              required
              maxLength={120}
              value={formState.fullName}
              onChange={updateField('fullName')}
            />
          </label>

          <label>
            Company / organization <small>(optional)</small>
            <input
              name="Company"
              autoComplete="organization"
              maxLength={150}
              value={formState.company}
              onChange={updateField('company')}
            />
          </label>

          <label>
            Email address
            <input
              name="Email"
              type="email"
              autoComplete="email"
              required
              maxLength={160}
              value={formState.email}
              onChange={updateField('email')}
            />
          </label>

          <label>
            Contact number
            <input
              name="Phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={50}
              value={formState.phone}
              onChange={updateField('phone')}
            />
          </label>

          <label>
            Project location
            <input
              name="Project location"
              required
              maxLength={160}
              value={formState.location}
              onChange={updateField('location')}
            />
          </label>

          <label>
            Project type
            <select
              name="Project type"
              required
              value={formState.projectType}
              onChange={updateField('projectType')}
            >
              <option value="">Select a project type</option>
              <option>Architecture &amp; engineering</option>
              <option>Artistic &amp; themed construction</option>
              <option>Landscape &amp; outdoor design</option>
              <option>Construction &amp; project delivery</option>
              <option>Other</option>
            </select>
          </label>

          <label>
            Estimated project budget <small>(optional)</small>
            <input
              name="Estimated budget"
              maxLength={100}
              value={formState.budget}
              onChange={updateField('budget')}
            />
          </label>

          <label>
            Expected project timeline
            <input
              name="Timeline"
              required
              maxLength={120}
              value={formState.timeline}
              onChange={updateField('timeline')}
            />
          </label>

          <label className="wide">
            Project description
            <textarea
              name="Project description"
              rows={5}
              required
              maxLength={1600}
              value={formState.description}
              onChange={updateField('description')}
            />
          </label>

          <p className="wide">
            You can attach a concept sketch or drawing in your email application.
          </p>

          <div className="actions wide">
            <button className="button" type="submit" name="action" value="email">
              Open Inquiry Email
            </button>
            <button
              className="button secondary"
              type="submit"
              name="action"
              value="download"
            >
              Download Project Brief
            </button>
          </div>

          <p id="form-status" className="wide" role="status">
            {statusMessage}
          </p>
        </form>
      </section>

      <section className="wrap section" id="faq">
        <h2>Frequently asked questions</h2>
        <div className="faq">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
