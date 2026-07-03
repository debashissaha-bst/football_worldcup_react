import { getTeamById, formatScore } from "../utils/standings";

export default function Knockout({ matches, teams }) {
  const knockoutMatches = matches.filter((match) => match.stage !== "Group Stage");

  return (
    <section className="section knockout">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Knockout Stage</p>
          <h2>Road to the Final</h2>
        </div>
      </div>

      <div className="bracket">
        {knockoutMatches.map((match) => {
          const home = getTeamById(teams, match.homeId);
          const away = getTeamById(teams, match.awayId);

          return (
            <article className="bracketCard" key={match.id}>
              <span>{match.stage}</span>
              <div>
                <p>{home.name}</p>
                <strong>{formatScore(match)}</strong>
                <p>{away.name}</p>
              </div>
              <small>{match.venue}</small>
            </article>
          );
        })}
      </div>
    </section>
  );
}
