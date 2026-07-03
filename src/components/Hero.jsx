export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="heroContent">
        <p className="eyebrow">Advanced React Practice Project</p>
        <h1>Football World Cup 2026 Dashboard</h1>
        <p>
          Explore teams, group standings, match results, knockout fixtures,
          player statistics, venue details, search, filters, and favorites in
          one responsive React website.
        </p>

        <div className="heroActions">
          <a href="#matches" className="primaryButton">View Matches</a>
          <a href="#standings" className="secondaryButton">See Standings</a>
        </div>
      </div>

      <div className="heroPanel">
        <div className="liveBadge">Live Project</div>
        <h3>Featured Quarter Final</h3>
        <div className="featuredMatch">
          <span>Argentina</span>
          <strong>VS</strong>
          <span>France</span>
        </div>
        <p>Miami Stadium · July 4, 2026 · 21:00</p>
      </div>
    </section>
  );
}
