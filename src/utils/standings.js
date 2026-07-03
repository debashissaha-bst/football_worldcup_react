export function getTeamById(teams, id) {
  return teams.find((team) => team.id === id);
}

export function calculateGroupStandings(teams, matches) {
  const groups = {};

  teams.forEach((team) => {
    if (!groups[team.group]) groups[team.group] = [];
    groups[team.group].push({
      ...team,
      played: 0,
      wins: 0,
      draws: 0,
      losses: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      goalDifference: 0,
      points: 0,
    });
  });

  const groupMatches = matches.filter(
    (match) => match.stage === "Group Stage" && match.status === "Finished"
  );

  groupMatches.forEach((match) => {
    const group = groups[match.group];
    const home = group.find((team) => team.id === match.homeId);
    const away = group.find((team) => team.id === match.awayId);

    home.played += 1;
    away.played += 1;

    home.goalsFor += match.homeScore;
    home.goalsAgainst += match.awayScore;
    away.goalsFor += match.awayScore;
    away.goalsAgainst += match.homeScore;

    if (match.homeScore > match.awayScore) {
      home.wins += 1;
      away.losses += 1;
      home.points += 3;
    } else if (match.homeScore < match.awayScore) {
      away.wins += 1;
      home.losses += 1;
      away.points += 3;
    } else {
      home.draws += 1;
      away.draws += 1;
      home.points += 1;
      away.points += 1;
    }
  });

  Object.keys(groups).forEach((groupName) => {
    groups[groupName] = groups[groupName]
      .map((team) => ({
        ...team,
        goalDifference: team.goalsFor - team.goalsAgainst,
      }))
      .sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
        if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
        return a.rank - b.rank;
      });
  });

  return groups;
}

export function getTournamentStats(matches, teams, players) {
  const finishedMatches = matches.filter((match) => match.status === "Finished");
  const totalGoals = finishedMatches.reduce(
    (sum, match) => sum + match.homeScore + match.awayScore,
    0
  );

  return {
    teams: teams.length,
    matches: matches.length,
    goals: totalGoals,
    avgGoals: finishedMatches.length ? (totalGoals / finishedMatches.length).toFixed(2) : "0.00",
    topScorer: [...players].sort((a, b) => b.goals - a.goals)[0],
  };
}

export function formatScore(match) {
  if (match.status === "Upcoming") return "vs";
  return `${match.homeScore} - ${match.awayScore}`;
}
