export default function Standings({ standings, activeGroup, setActiveGroup }) {
  const groups = Object.keys(standings);

  return (
    <section id="standings" className="section">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Group Table</p>
          <h2>Calculated Standings</h2>
        </div>

        <div className="groupTabs">
          {groups.map((group) => (
            <button
              key={group}
              className={activeGroup === group ? "active" : ""}
              onClick={() => setActiveGroup(group)}
            >
              Group {group}
            </button>
          ))}
        </div>
      </div>

      <div className="tableWrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Team</th>
              <th>P</th>
              <th>W</th>
              <th>D</th>
              <th>L</th>
              <th>GF</th>
              <th>GA</th>
              <th>GD</th>
              <th>Pts</th>
            </tr>
          </thead>
          <tbody>
            {standings[activeGroup].map((team, index) => (
              <tr key={team.id}>
                <td>{index + 1}</td>
                <td>
                  <div className="teamCell">
                    <span style={{ background: team.color }}></span>
                    <div>
                      <strong>{team.name}</strong>
                      <small>{team.code}</small>
                    </div>
                  </div>
                </td>
                <td>{team.played}</td>
                <td>{team.wins}</td>
                <td>{team.draws}</td>
                <td>{team.losses}</td>
                <td>{team.goalsFor}</td>
                <td>{team.goalsAgainst}</td>
                <td>{team.goalDifference}</td>
                <td><strong>{team.points}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
