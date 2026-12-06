export default function SectionHeading({
  index,
  kicker,
  title,
  accent,
  meta,
  description,
  accentColor = 'green',
}) {
  return (
    <div className="section-heading">
      <div className="section-heading__meta">
        <span className="section-heading__index">{index}</span>
        <span className="section-heading__kicker">[ {kicker} ]</span>
        <span className="section-heading__line" aria-hidden="true" />
        <span className="section-heading__meta-tail">{meta}</span>
      </div>
      <h2 className="section-heading__title">
        {title} <span className={`text-outline text-outline--${accentColor}`}>{accent}</span>
      </h2>
      {description ? <p className="section-heading__desc">{description}</p> : null}
    </div>
  );
}
