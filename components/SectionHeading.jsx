export default function SectionHeading({ title, lead, id, aside }) {
  return (
    <div className="section-heading reveal">
      <h2 id={id}>{title}</h2>
      {(lead || aside) && (
        <div className="section-heading-side">
          {lead && <p>{lead}</p>}
          {aside}
        </div>
      )}
    </div>
  );
}
