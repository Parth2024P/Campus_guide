import FoodCard from './FoodCard'

function FoodList({ places, deletePlace }) {
  return (
    <div className="restaurant-grid">
      {places.map((place) => (
        <FoodCard key={place.id} place={place} deletePlace={deletePlace} />
      ))}
    </div>
  )
}

export default FoodList