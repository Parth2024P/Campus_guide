import { useMemo, useState } from 'react'
import FoodForm from './FoodForm'
import FoodList from './FoodList'

const initialPlaces = [
  {
    id: 1,
    name: 'Campus Cafeteria',
    description: 'Affordable meals for all students with daily special menus.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    rating: '4.5',
    category: 'Fast Food',
  },
  {
    id: 2,
    name: 'Library Coffee Bar',
    description: 'Quiet cafe with coffee, snacks and study space.',
    image: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=80',
    rating: '4.7',
    category: 'Cafe',
  },
]

/**
 * FoodGuide Component - Parent component managing food places state and passing props
 * 
 * This component demonstrates:
 * - STATE management: Managing places array and search state with useState
 * - PROPS passing: Distributing data and callbacks to child components
 * - PROPS callbacks: Passing addPlace and deletePlace functions as props to children
 * - Props filtering: Computing filtered places before passing filtered props to FoodList
 * 
 * @component
 * @returns {JSX.Element} Food guide section with form, search, and food list
 */
export default function FoodGuide() {
  // STATE: Maintains array of food places
  const [places, setPlaces] = useState(initialPlaces)
  
  // STATE: Maintains search query for filtering
  const [search, setSearch] = useState('')

  /**
   * Memoized filtered places - Prepared for props passing to FoodList
   * Filters places array before passing as props to child component
   */
  const filteredPlaces = useMemo(() => {
    if (!search.trim()) return places
    const q = search.toLowerCase()
    return places.filter((place) =>
      [place.name, place.description, place.category].join(' ').toLowerCase().includes(q),
    )
  }, [places, search])

  /**
   * Handler for adding new place
   * PROPS CALLBACK: This function is passed as props.addPlace to FoodForm
   * @param {Object} place - Place object received via props callback from FoodForm
   */
  const addPlace = (place) => {
    const nextId = places.length ? Math.max(...places.map((p) => p.id)) + 1 : 1
    setPlaces((prev) => [...prev, { ...place, id: nextId }])
  }

  /**
   * Handler for deleting place
   * PROPS CALLBACK: This function is passed as props.deletePlace to FoodList
   * @param {number} id - Place ID received via props callback from FoodList
   */
  const deletePlace = (id) => {
    setPlaces((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <section className="food-page">
      <div className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="hero-badge">🍽️ Campus Food Guide</div>
          <h1 className="hero-title">Discover the best places to eat on campus</h1>
          <p className="hero-sub">Add, search and view campus restaurants with admin approval via password.</p>
          <input
            className="restaurant-search-bar"
            type="search"
            placeholder="Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* PROPS PASSING: Passing props.addPlace callback to FoodForm child component */}
      <FoodForm addPlace={addPlace} />

      <div className="categories">
        <span className="category">All</span>
        <span className="category">Fast Food</span>
        <span className="category">Cafe</span>
        <span className="category">Chinese</span>
        <span className="category">Bakery</span>
      </div>

      {/* PROPS PASSING: Passing props.places (filtered array) and props.deletePlace (callback) to FoodList */}
      <FoodList places={filteredPlaces} deletePlace={deletePlace} />

      {filteredPlaces.length === 0 && <p>No restaurants found.</p>}
    </section>
  )
}