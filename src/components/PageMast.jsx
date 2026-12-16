export default function PageMast({ label, title, description }) {
  return (
    <div className="mast">
      <div className="wrap">
        {label ? <p className="label">{label}</p> : null}
        <h1>{title}</h1>
        <p className="dek">{description}</p>
      </div>
    </div>
  );
}
