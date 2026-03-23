export default function HeroSection({ searchQuery, setSearchQuery }) {
  return (
    <header className="hero">
      <div className="hero-bg">
        <div className="hero-blob blob1" />
        <div className="hero-blob blob2" />
        <div className="hero-blob blob3" />
      </div>
      <div className="hero-content">
        <div className="hero-badge">🎓 VIT Chennai</div>
        <h1 className="hero-title">
          Campus <span className="accent">Events</span> Portal
        </h1>
        <p className="hero-sub">Discover, Join & Organize Events Across Campus</p>
        <div className="search-bar">
          <input
          className="event-search"
            type="text"
            placeholder="Search events, clubs, departments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery("")}>✕</button>
          )}
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-icon">🎯</span>
            <span>Events Hub</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-icon">📅</span>
            <span>Live Schedule</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-icon">🏛️</span>
            <span>All Departments</span>
          </div>
        </div>
      </div>
    </header>
  );
}