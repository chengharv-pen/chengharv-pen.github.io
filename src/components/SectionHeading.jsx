export default function SectionHeading({ kicker, children }) {
  return (
    <div className="section-heading reveal">
      <p className="section-heading__kicker">{kicker}</p>
      <h2>{children}</h2>
    </div>
  );
}
