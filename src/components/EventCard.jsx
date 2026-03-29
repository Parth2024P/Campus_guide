const categoryIcons = {
  default: "🎓",
  hackathon: "💻",
  workshop: "🛠️",
  seminar: "📚",
  sports: "⚽",
  cultural: "🎭",
  tech: "🔬",
};

function getCategoryIcon(name = "", conductedBy = "") {
  const combined = (name + conductedBy).toLowerCase();
  if (combined.includes("hack") || combined.includes("code")) return categoryIcons.hackathon;
  if (combined.includes("workshop")) return categoryIcons.workshop;
  if (combined.includes("seminar") || combined.includes("fdp") || combined.includes("lecture")) return categoryIcons.seminar;
  if (combined.includes("sport") || combined.includes("game")) return categoryIcons.sports;
  if (combined.includes("cultural") || combined.includes("fest") || combined.includes("dance")) return categoryIcons.cultural;
  if (combined.includes("ai") || combined.includes("tech") || combined.includes("science")) return categoryIcons.tech;
  return categoryIcons.default;
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

const gradients = [
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
  "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
  "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
];

function getGradient(id) {
  return gradients[id % gradients.length];
}

/**
 * EventCard Component - Display individual event with details
 * 
 * PROPS RECEIVED:
 * @param {Object} props - Component props object
 * @param {Object} props.event - Props: Event object with id, name, date, time, venue, conductedBy, description, participants
 * @param {Function} props.onDelete - Props: Callback function to delete event
 * @param {string} props.variant - Props: Card variant style
 */
export default function EventCard(props) {
  const icon = getCategoryIcon(props.event.name, props.event.conductedBy)
  const gradient = getGradient(props.event.id % 8)
  const today = new Date().toISOString().split("T")[0]
  const isToday = props.event.date === today

  return (
    <div className={`event-card ${props.variant || "normal"}`}>
      <div className="card-visual" style={{ background: gradient }}>
        <span className="card-big-icon">{icon}</span>
        {isToday && <span className="today-badge">Today</span>}
        <div className="card-overlay" />
      </div>

      <div className="card-body">
        <div className="card-top">
            <span className="card-org-badge">{props.event.conductedBy}</span>
          </div>
          
          <h3 className="card-title">{props.event.name}</h3>
          
          {props.event.description && <p className="card-desc">{props.event.description}</p>}

          <div className="card-meta">
            <div className="meta-item">
              <span></span>
              <span>{formatDate(props.event.date)}</span>
            </div>
            <div className="meta-item">
              <span></span>
              <span>{props.event.time}</span>
            </div>
            <div className="meta-item">
              <span></span>
              <span>{props.event.venue}</span>
            </div>
            <div className="meta-item">
              <span></span>
              <span>{props.event.participants || 0} participants</span>
            </div>
          </div>

          <div className="card-footer">
            <div className="remaining-badge">
              <span></span>
              <span>Open</span>
            </div>
            <button className="delete-btn" onClick={() => props.onDelete(props.event.id)}>
              Delete
            </button>
          </div>
        </div>
      </div>
    )
  }