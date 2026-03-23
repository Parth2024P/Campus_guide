import { useNavigate } from 'react-router-dom'

function FoodCard({ place, deletePlace }) {
  const navigate = useNavigate()

  return (
    <div className="restaurant-card" onClick={() => navigate(`/restaurant/${encodeURIComponent(place.name)}`)}>
      <div className="image-container">
        <img src={place.image || 'https://via.placeholder.com/400x250?text=No+Image'} alt={place.name} />
      </div>

      <div className="restaurant-info">
        <h3>{place.name}</h3>
        <p>{place.description}</p>
        <span>⭐ {place.rating}</span>

        {deletePlace && (
          <div className="admin-buttons">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                deletePlace(place.id)
              }}
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default FoodCard