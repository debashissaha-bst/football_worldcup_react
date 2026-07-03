import { getTeamById } from "../utils/standings";

export default function Players({ players, teams, search, setSearch, position, setPosition }) {
  const positions = ["All", ...new Set(players.map((player) => player.position))];

  const filteredPlayers = players
    .filter((player) => position === "All" || player.position === position)
    .filter((player) => {
      const team = getTeamById(teams, player.teamId);
      const text = `${player.name} ${team.name} ${player.position}`.toLowerCase();
      return text.includes(search.toLowerCase());
    })
    .sort((a, b) => b.goals - a.goals || b.rating - a.rating);

  return (
    <section id="players" className="section">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Player Analytics</p>
          <h2>Top Player Statistics</h2>
        </div>

        <div className="filters">
          <input
            type="search"
            placeholder="Search player or team..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={position} onChange={(e) => setPosition(e.target.value)}>
            {positions.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="playerGrid">
        {filteredPlayers.map((player, index) => {
          const team = getTeamById(teams, player.teamId);

          return (
            <article className="playerCard" key={player.id}>
              <div className="rank">#{index + 1}</div>
              <h3>{player.name}</h3>
              <p>{team.name} · #{player.number} · {player.position}</p>

              <div className="playerStats">
                <span><strong>{player.goals}</strong> Goals</span>
                <span><strong>{player.assists}</strong> Assists</span>
                <span><strong>{player.rating}</strong> Rating</span>
              </div>

              <div className="progress">
                <div style={{ width: `${Math.min(player.rating * 10, 100)}%` }}></div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
