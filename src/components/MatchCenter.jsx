import { getTeamById, formatScore } from "../utils/standings";

export default function MatchCenter({
  teams,
  matches,
  selectedStage,
  setSelectedStage,
  selectedTeam,
  setSelectedTeam,
}) {
  const stages = ["All", ...new Set(matches.map((match) => match.stage))];

  const filteredMatches = matches.filter((match) => {
    const stageOk = selectedStage === "All" || match.stage === selectedStage;
    const teamOk =
      selectedTeam === "All" ||
      match.homeId === Number(selectedTeam) ||
      match.awayId === Number(selectedTeam);

    return stageOk && teamOk;
  });

  return (
    <section id="matches" className="section">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Match Center</p>
          <h2>Fixtures and Results</h2>
        </div>

        <div className="filters">
          <select value={selectedStage} onChange={(e) => setSelectedStage(e.target.value)}>
            {stages.map((stage) => (
              <option key={stage} value={stage}>{stage}</option>
            ))}
          </select>

          <select value={selectedTeam} onChange={(e) => setSelectedTeam(e.target.value)}>
            <option value="All">All Teams</option>
            {teams.map((team) => (
              <option value={team.id} key={team.id}>{team.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="matchGrid">
        {filteredMatches.map((match) => {
          const home = getTeamById(teams, match.homeId);
          const away = getTeamById(teams, match.awayId);

          return (
            <article className="matchCard" key={match.id}>
              <div className="matchMeta">
                <span>{match.stage}</span>
                <small>{match.status}</small>
              </div>

              <div className="scoreLine">
                <div>
                  <strong>{home.code}</strong>
                  <p>{home.name}</p>
                </div>

                <b>{formatScore(match)}</b>

                <div>
                  <strong>{away.code}</strong>
                  <p>{away.name}</p>
                </div>
              </div>

              <div className="matchFooter">
                <span>{match.date} · {match.time}</span>
                <span>{match.venue}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
