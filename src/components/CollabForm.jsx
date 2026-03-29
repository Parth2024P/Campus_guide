import { useState } from 'react'

/**
 * CollabForm Component - Form Component receiving props callbacks
 * 
 * PROPS RECEIVED:
 * @param {Object} props - Component props object
 * @param {Function} props.onSubmit - Props: Callback function called when form is submitted
 */
export default function CollabForm(props) {
  // STATE: Form data state
  const [form, setForm] = useState({
    title: '',
    description: '',
    skills: '',
    teamSize: '',
    contact: '',
    type: 'Project',
  })
  
  // STATE: Validation errors state
  const [errors, setErrors] = useState({})
  
  // STATE: Success message state
  const [success, setSuccess] = useState(false)


  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.title.trim()) err.title = 'Project title is required'
    if (!form.description.trim()) err.description = 'Description is required'
    if (!form.skills.trim()) err.skills = 'Skills required field is needed'
    if (!form.teamSize.trim()) err.teamSize = 'Team size is required'
    if (!form.contact.trim()) err.contact = 'Contact details are required'

    if (Object.keys(err).length) {
      setErrors(err)
      return
    }

    
    props.onSubmit(form)
    
    // Reset form after successful submission
    setForm({ title: '', description: '', skills: '', teamSize: '', contact: '', type: 'Project' })
    setSuccess(true)
    setTimeout(() => setSuccess(false), 2200)
  }

  return (
    <form className="collab-form" onSubmit={submit}>
      {success && <div className="success-toast">Request posted successfully!</div>}

      <input name="title" placeholder="Project title" value={form.title} onChange={handleChange} />
      {errors.title && <span className="error-msg">{errors.title}</span>}

      <textarea name="description" placeholder="Description & goals" value={form.description} onChange={handleChange} rows={3} />
      {errors.description && <span className="error-msg">{errors.description}</span>}

      <input name="skills" placeholder="Skills needed (comma-separated)" value={form.skills} onChange={handleChange} />
      {errors.skills && <span className="error-msg">{errors.skills}</span>}

      <input name="teamSize" placeholder="Team size (e.g., 3-5)" value={form.teamSize} onChange={handleChange} />
      {errors.teamSize && <span className="error-msg">{errors.teamSize}</span>}

      <input name="contact" placeholder="Your email or handle" value={form.contact} onChange={handleChange} />
      {errors.contact && <span className="error-msg">{errors.contact}</span>}

      <select name="type" value={form.type} onChange={handleChange}>
        <option>Project</option>
        <option>Event</option>
        <option>Research</option>
        <option>Internship</option>
      </select>

      <button type="submit">Submit Collaboration Request</button>
    </form>
  )
}