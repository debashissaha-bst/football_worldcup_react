export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <a href="#home" className="brand">
        <span className="brandIcon">⚽</span>
        <div>
          <strong>WorldCup 2026</strong>
          <small>React Dashboard</small>
        </div>
      </a>

      <div className="navLinks">
        <a href="#matches">Matches</a>
        <a href="#standings">Standings</a>
        <a href="#players">Players</a>
        <a href="#venues">Venues</a>
      </div>

      <button className="themeButton" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>
    </nav>
  );
}
