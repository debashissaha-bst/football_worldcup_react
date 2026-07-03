export default function Venues({ venues }) {
  return (
    <section id="venues" className="section">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Host Cities</p>
          <h2>Featured Venues</h2>
        </div>
      </div>

      <div className="venueGrid">
        {venues.map((venue) => (
          <article className="venueCard" key={venue.name}>
            <h3>{venue.name}</h3>
            <p>{venue.city}</p>
            <strong>{venue.capacity.toLocaleString()} capacity</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
