// "WiseMarket — 4-Country Marketplace" reads as a name with a quieter second line.
export default function ProjectTitle({ name }) {
  const [title, sub] = name.split(" — ");
  return (
    <>
      {title}
      {sub && (
        <>
          {" "}
          <span className="title-sub">{sub}</span>
        </>
      )}
    </>
  );
}
