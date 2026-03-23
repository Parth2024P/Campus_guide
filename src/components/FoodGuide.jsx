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

export default function FoodGuide() {
  const [places, setPlaces] = useState(initialPlaces)
  const [search, setSearch] = useState('')

  const filteredPlaces = useMemo(() => {
    if (!search.trim()) return places
    const q = search.toLowerCase()
    return places.filter((place) =>
      [place.name, place.description, place.category].join(' ').toLowerCase().includes(q),
    )
  }, [places, search])

  const addPlace = (place) => {
    const nextId = places.length ? Math.max(...places.map((p) => p.id)) + 1 : 1
    setPlaces((prev) => [...prev, { ...place, id: nextId }])
  }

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
            className="search-bar"
            type="search"
            placeholder="Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <FoodForm addPlace={addPlace} />

      <div className="categories">
        <span className="category">All</span>
        <span className="category">Fast Food</span>
        <span className="category">Cafe</span>
        <span className="category">Chinese</span>
        <span className="category">Bakery</span>
      </div>

      <FoodList places={filteredPlaces} deletePlace={deletePlace} />

      {filteredPlaces.length === 0 && <p>No restaurants found.</p>}
    </section>
  )
}