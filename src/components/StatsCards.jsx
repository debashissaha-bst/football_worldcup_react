export default function StatsCards({ stats }) {
  const cards = [
    { label: "Teams", value: stats.teams, icon: "🏳️" },
    { label: "Matches", value: stats.matches, icon: "📅" },
    { label: "Goals", value: stats.goals, icon: "🥅" },
    { label: "Avg Goals", value: stats.avgGoals, icon: "📈" },
  ];

  return (
    <section className="statsGrid">
      {cards.map((card) => (
        <article className="statCard" key={card.label}>
          <span>{card.icon}</span>
          <div>
            <h3>{card.value}</h3>
            <p>{card.label}</p>
          </div>
        </article>
      ))}

      <article className="statCard wide">
        <span>👑</span>
        <div>
          <h3>{stats.topScorer.name}</h3>
          <p>Current Top Scorer · {stats.topScorer.goals} goals</p>
        </div>
      </article>
    </section>
  );
}
