import { useMemo, useState } from 'react'
import CollabForm from './CollabForm'
import CollabCard from './CollabCard'

const initialRequests = []


/**
 * CollabRequests Component - Parent component managing state and passing props
 * 
 * This component demonstrates:
 * - STATE management with useState hook
 * - PROPS passing to child components (CollabForm, CollabCard)
 * - PROPS callbacks passed to children
 * - Props filtering before passing filtered data to children
 */
export default function CollabRequests() {
  // STATE: Maintains array of collaboration requests
  const [requests, setRequests] = useState(initialRequests)
  
  // STATE: Maintains search filter text
  const [filter, setFilter] = useState('')

  /**
   * Memoized filtered requests - Preparations for props
   * Filters the requests before passing them as props to CollabCard components
   */
  const filteredRequests = useMemo(() => {
    if (!filter.trim()) return requests
    const q = filter.toLowerCase()
    return requests.filter((req) =>
      [req.title, req.description, req.skills, req.type].join(' ').toLowerCase().includes(q),
    )
  }, [requests, filter])

  /**
   * Handler for adding new request
   * PROPS CALLBACK: This function is passed as props.onSubmit to CollabForm
   * @param {Object} req - Request object received via props callback from CollabForm
   */
  const addRequest = (req) => {
    const nextId = requests.length ? Math.max(...requests.map((r) => r.id)) + 1 : 1
    setRequests((prev) => [...prev, { ...req, id: nextId }])
  }

  /**
   * Handler for deleting request
   * PROPS CALLBACK: This function is passed as props.onDelete to CollabCard
   * @param {number} id - Request ID received via props callback from CollabCard
   */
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
          {/* PROPS PASSING: Passing props.onSubmit callback to CollabForm child component */}
          <CollabForm onSubmit={addRequest} />
        </div>
        <div className="collab-right">
          {filteredRequests.length ? (
            filteredRequests.map((req) => (
              /* PROPS PASSING: Each CollabCard receives props from parent */
              /* Props: request object (data), onDelete callback (function) */
              <CollabCard 
                key={req.id} 
                request={req} 
                onDelete={deleteRequest} 
              />
            ))
          ) : (
            <p>No collaboration requests yet. Add one!</p>
          )}
        </div>
      </div>
    </section>
  )
}