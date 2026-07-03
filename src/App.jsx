import { useEffect, useMemo, useState } from "react";
import { teams, matches, players, venues } from "./data/tournamentData";
import { calculateGroupStandings, getTournamentStats } from "./utils/standings";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsCards from "./components/StatsCards";
import MatchCenter from "./components/MatchCenter";
import Standings from "./components/Standings";
import TeamExplorer from "./components/TeamExplorer";
import Players from "./components/Players";
import Knockout from "./components/Knockout";
import Venues from "./components/Venues";
import Footer from "./components/Footer";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("worldcup-theme") === "dark";
  });
  const [selectedStage, setSelectedStage] = useState("All");
  const [selectedTeam, setSelectedTeam] = useState("All");
  const [activeGroup, setActiveGroup] = useState("A");
  const [search, setSearch] = useState("");
  const [position, setPosition] = useState("All");
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorite-teams");
    return saved ? JSON.parse(saved) : [];
  });

  const standings = useMemo(() => calculateGroupStandings(teams, matches), []);
  const stats = useMemo(() => getTournamentStats(matches, teams, players), []);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    localStorage.setItem("worldcup-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("favorite-teams", JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(teamId) {
    setFavorites((current) =>
      current.includes(teamId)
        ? current.filter((id) => id !== teamId)
        : [...current, teamId]
    );
  }

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <StatsCards stats={stats} />
        <MatchCenter
          teams={teams}
          matches={matches}
          selectedStage={selectedStage}
          setSelectedStage={setSelectedStage}
          selectedTeam={selectedTeam}
          setSelectedTeam={setSelectedTeam}
        />
        <Standings
          standings={standings}
          activeGroup={activeGroup}
          setActiveGroup={setActiveGroup}
        />
        <TeamExplorer
          teams={teams}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
        <Players
          players={players}
          teams={teams}
          search={search}
          setSearch={setSearch}
          position={position}
          setPosition={setPosition}
        />
        <Knockout matches={matches} teams={teams} />
        <Venues venues={venues} />
      </main>
      <Footer />
    </>
  );
}
