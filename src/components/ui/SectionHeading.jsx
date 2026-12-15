export default function SectionHeading({ eyebrow, title, text, light = false }) {
  return <div className={light ? "section-heading light" : "section-heading"}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}