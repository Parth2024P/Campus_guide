import FoodCard from './FoodCard'

/**
 * FoodList Component - Renders list of food places as cards
 * 
 * This component demonstrates:
 * - PROPS receiving: Destructured props.places array and props.deletePlace callback
 * - PROPS passing: Distributing props to child FoodCard components
 * - Props drilling: Passing props down through multiple component levels
 * 
 * PROPS RECEIVED:
 * @param {Object} props - Props object from parent component
 * @param {Array} props.places - Props: Array of place objects to display
 *   - Each place object: {id, name, description, image, rating, category}
 * @param {Function} props.deletePlace - Props: Callback function to delete a place
 * 
 * @component
 * @param {Object} props - Props containing places array and deletePlace callback
 * @returns {JSX.Element} Grid container with FoodCard components
 */
function FoodList({ places, deletePlace }) {
  return (
    <div className="restaurant-grid">
      {/* PROPS DRILLING: Iterating through props.places array */}
      {places.map((place) => (
        /* PROPS PASSING: Passing props.place object and props.deletePlace callback to each FoodCard child */
        <FoodCard key={place.id} place={place} deletePlace={deletePlace} />
      ))}
    </div>
  )
}

export default FoodList