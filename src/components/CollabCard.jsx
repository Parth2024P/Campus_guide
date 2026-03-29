/**
 * CollabCard Component - Display collaboration request
 * 
 * PROPS RECEIVED:
 * @param {Object} props - Component props object
 * @param {Object} props.request - Props: Request object with id, title, type, description, skills, teamSize, contact
 * @param {Function} props.onDelete - Props: Callback function to delete request
 */
export default function CollabCard(props) {
  const coverImages = {
    Project: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    Event: 'https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&w=800&q=80',
    Research: 'https://images.unsplash.com/photo-1559028012-4816312e76bd?auto=format&fit=crop&w=800&q=80',
    Internship: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
    default: 'https://images.unsplash.com/photo-1581092334487-3a94f1b39758?auto=format&fit=crop&w=800&q=80',
  }

  const imageSrc = coverImages[props.request.type] || coverImages.default

  return (
    <div className="collab-card">
      <div className="collab-card-inner">
        <div className="collab-card-media">
          <img src={imageSrc} alt={props.request.type} />
        </div>
        <div className="collab-card-content">
          <div className="collab-card-header">
            <h3>{props.request.title}</h3>
            <span className="collab-category">{props.request.type}</span>
          </div>
          <p className="collab-description">{props.request.description}</p>

          <div className="collab-details-grid">
            <div>
              <strong>Skills:</strong> {props.request.skills}
            </div>
            <div>
              <strong>Team:</strong> {props.request.teamSize}
            </div>
            <div>
              <strong>Contact:</strong> {props.request.contact}
            </div>
            <div />
          </div>

          <button className="delete-btn" onClick={() => props.onDelete(props.request.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}