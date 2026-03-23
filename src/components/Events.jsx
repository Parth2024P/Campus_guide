import { useMemo, useState } from 'react'
import HeroSection from './HeroSection'
import AddEventForm from './AddEventForm'
import EventCard from './EventCard'

const initialEvents = [

]

export default function Events() {
  const [events, setEvents] = useState(initialEvents)
  const [searchQuery, setSearchQuery] = useState('')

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

  const handleAddEvent = (newEvent) => {
    const nextId = events.length ? Math.max(...events.map((e) => e.id)) + 1 : 1
    setEvents((prev) => [...prev, { ...newEvent, id: nextId }])
  }

  const handleDeleteEvent = (id) => {
    setEvents((prev) => prev.filter((event) => event.id !== id))
  }

  return (
    <>
      <HeroSection searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <section className="events-content">
        <div className="events-left">
          <AddEventForm onAdd={handleAddEvent} />
        </div>

        <div className="events-right">
          {filteredEvents.length ? (
            filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} onDelete={handleDeleteEvent} />
            ))
          ) : (
            <div className="no-events">No events match your search.</div>
          )}
        </div>
      </section>
    </>
  )
}