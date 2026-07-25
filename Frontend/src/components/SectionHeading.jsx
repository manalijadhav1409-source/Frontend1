function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={`text-${align} mb-4`}>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

export default SectionHeading;
