import { useMemo, useState } from 'react'
import HeroSection from './HeroSection'
import AddEventForm from './AddEventForm'
import EventCard from './EventCard'

const initialEvents = [

]

/**
 * Events Component - Manages state and passes props to child components
 * 
 * This component demonstrates:
 * - State management with useState hook
 * - Props drilling (passing props down to child components)
 * - Props callbacks (passing functions as props from parent to child)
 * - Props destructuring in child components
 * 
 * @component
 * @returns {JSX.Element} Events page with form and event cards
 */
export default function Events() {
  // STATE: Manages the events array
  const [events, setEvents] = useState(initialEvents)
  
  // STATE: Manages search query text
  const [searchQuery, setSearchQuery] = useState('')

  /**
   * Filtered Events - Memoized props for EventCard components
   * Filters events based on searchQuery before passing as props
   */
  const filteredEvents = useMemo(() => {
    if (!searchQuery.trim()) return events
    const term = searchQuery.toLowerCase()
    return events.filter((event) =>
      [event.name, event.description, event.venue, event.conductedBy]
        .join(' ')
        .toLowerCase()
        .includes(term),
    )
  }, [events, searchQuery])

  /**
   * Handler for adding new event
   * PROPS CALLBACK: This function is passed as props to AddEventForm child component
   * @param {Object} newEvent - Event object received as props callback
   */
  const handleAddEvent = (newEvent) => {
    const nextId = events.length ? Math.max(...events.map((e) => e.id)) + 1 : 1
    setEvents((prev) => [...prev, { ...newEvent, id: nextId }])
  }

  /**
   * Handler for deleting event
   * PROPS CALLBACK: This function is passed as props to EventCard child component
   * @param {number} id - Event ID received from props callback
   */
  const handleDeleteEvent = (id) => {
    setEvents((prev) => prev.filter((event) => event.id !== id))
  }

  return (
    <>
      {/* PROPS DRILLING: Passing props down to HeroSection component */}
      {/* Props being passed: searchQuery (state), setSearchQuery (state setter) */}
      <HeroSection 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
      />

      <section className="events-content">
        <div className="events-left">
          {/* PROPS CALLBACK: Passing handleAddEvent as props to AddEventForm */}
          {/* This function will be called from within AddEventForm when form is submitted */}
          <AddEventForm onAdd={handleAddEvent} />
        </div>

        <div className="events-right">
          {filteredEvents.length ? (
            filteredEvents.map((event) => (
              /* PROPS PASSING: Each EventCard receives props from parent component */
              /* Props: event object data, onDelete callback function */
              <EventCard 
                key={event.id} 
                event={event} 
                onDelete={handleDeleteEvent} 
              />
            ))
          ) : (
            <div className="no-events">No events match your search.</div>
          )}
        </div>
      </section>
    </>
  )
}