import { useMemo, useState } from 'react'
import CollabForm from './CollabForm'
import CollabCard from './CollabCard'

const initialRequests = []

export default function CollabRequests() {
  const [requests, setRequests] = useState(initialRequests)
  const [filter, setFilter] = useState('')

  const filteredRequests = useMemo(() => {
    if (!filter.trim()) return requests
    const q = filter.toLowerCase()
    return requests.filter((req) =>
      [req.title, req.description, req.skills, req.type].join(' ').toLowerCase().includes(q),
    )
  }, [requests, filter])

  const addRequest = (req) => {
    const nextId = requests.length ? Math.max(...requests.map((r) => r.id)) + 1 : 1
    setRequests((prev) => [...prev, { ...req, id: nextId }])
  }

  const deleteRequest = (id) => {
    setRequests((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <section className="collab-section">
      <div className="collab-hero">
        <h1>Collaboration Requests</h1>
        <p>Post your collaboration needs so others can join your team.</p>
      </div>
      <input
        className="search-bar"
        type="search"
        placeholder="Search requests..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <div className="collab-grid">
        <div className="collab-left">
          <CollabForm onSubmit={addRequest} />
        </div>
        <div className="collab-right">
          {filteredRequests.length ? (
            filteredRequests.map((req) => (
              <CollabCard key={req.id} request={req} onDelete={deleteRequest} />
            ))
          ) : (
            <p>No collaboration requests yet. Add one!</p>
          )}
        </div>
      </div>
    </section>
  )
}