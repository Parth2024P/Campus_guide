/**
 * HeroSection Component - Search Bar Component receiving props
 * 
 * PROPS RECEIVED from parent (Events component):
 * @param {Object} props - Component props object
 * @param {string} props.searchQuery - Props: Current search query value from parent state
 * @param {Function} props.setSearchQuery - Props: Function to update search query in parent
 * 
 * This component demonstrates:
 * - Props destructuring: extracting props.searchQuery and props.setSearchQuery
 * - Props usage: Using props.searchQuery to display current value
 * - Props callback: Calling props.setSearchQuery() to update parent state
 * - Two-way data binding via props: Child reads from props.searchQuery and calls props.setSearchQuery
 */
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
            /* PROPS USAGE: Reading from props.searchQuery (current search value) */
            value={searchQuery}
            /* PROPS CALLBACK: Calling props.setSearchQuery to update parent state */
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {/* PROPS USAGE: Using props.searchQuery to conditionally show clear button */}
          {searchQuery && (
            /* PROPS CALLBACK: Calling props.setSearchQuery("") to clear search in parent */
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