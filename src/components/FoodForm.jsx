import { useState } from 'react'

function FoodForm({ addPlace }) {
  const [form, setForm] = useState({
    name: '',
    description: '',
    image: '',
    rating: '',
    category: 'Fast Food',
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  const submit = (e) => {
    e.preventDefault()

    const errorPayload = {}
    if (!form.name.trim()) errorPayload.name = 'Restaurant name is required'
    if (!form.description.trim()) errorPayload.description = 'Description is required'
    if (!form.image.trim()) errorPayload.image = 'Image URL is required'
    if (!form.rating.trim()) errorPayload.rating = 'Rating is required'

    if (Object.keys(errorPayload).length > 0) {
      setErrors(errorPayload)
      setSuccess(false)
      return
    }

    addPlace({
      name: form.name,
      description: form.description,
      image: form.image,
      rating: form.rating,
      category: form.category,
    })
    setForm({ name: '', description: '', image: '', rating: '', category: 'Fast Food', password: '' })
    setErrors({})
    setSuccess(true)
    setTimeout(() => setSuccess(false), 2500)
  }

  return (
    <form className="form" onSubmit={submit}>
      {success && <div className="success-toast">Restaurant added successfully!</div>}
      <input name="name" placeholder="Restaurant name" value={form.name} onChange={handleChange} />
      {errors.name && <span className="error-msg">{errors.name}</span>}

      <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      {errors.description && <span className="error-msg">{errors.description}</span>}

      <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />
      {errors.image && <span className="error-msg">{errors.image}</span>}

      <input name="rating" placeholder="Rating" value={form.rating} onChange={handleChange} />
      {errors.rating && <span className="error-msg">{errors.rating}</span>}

      <select name="category" value={form.category} onChange={handleChange}>
        <option>Fast Food</option>
        <option>Cafe</option>
        <option>Chinese</option>
        <option>Drinks</option>
        <option>Bakery</option>
      </select>

      <button type="submit">Add</button>
    </form>
  )
}

export default FoodForm