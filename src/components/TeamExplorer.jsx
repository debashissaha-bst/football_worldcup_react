export default function TeamExplorer({ teams, favorites, toggleFavorite }) {
  return (
    <section className="section">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Team Explorer</p>
          <h2>Teams and Coaches</h2>
        </div>
        <p className="helperText">Click the star to save favorite teams in your browser.</p>
      </div>

      <div className="teamGrid">
        {teams.map((team) => (
          <article className="teamCard" key={team.id}>
            <div className="teamColor" style={{ background: team.color }}></div>
            <button
              className={`favoriteButton ${favorites.includes(team.id) ? "saved" : ""}`}
              onClick={() => toggleFavorite(team.id)}
              title="Save favorite"
            >
              ★
            </button>
            <h3>{team.name}</h3>
            <p>{team.code} · Group {team.group}</p>
            <small>Coach: {team.coach}</small>
            <strong>World Rank: {team.rank}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
