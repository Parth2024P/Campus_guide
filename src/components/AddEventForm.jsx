import { useState } from "react";

const SECRET_EVENT_PASSWORD = 'campus123';

const emptyForm = {
  name: "",
  description: "",
  participants: "",
  date: "",
  time: "",
  venue: "",
  conductedBy: "",
  eventPassword: "",
};

/**
 * AddEventForm Component - Receives props callback from parent
 * 
 * PROPS RECEIVED:
 * @param {Object} props - Component props object
 * @param {Function} props.onAdd - Props callback function called when event is added
 * 
 * This component demonstrates:
 * - Props destructuring: extracting props.onAdd from props object
 * - Props callback usage: calling props.onAdd() to send data to parent component
 */
export default function AddEventForm({ onAdd }) {
  // STATE: Form data is maintained locally in state
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Event name is required";
    if (!form.date) e.date = "Date is required";
    if (!form.time) e.time = "Time is required";
    if (!form.venue.trim()) e.venue = "Venue is required";
    if (!form.conductedBy.trim()) e.conductedBy = "Organizer is required";

    if (!form.eventPassword.trim()) {
      e.eventPassword = "Password is required to add event";
    } else if (form.eventPassword !== SECRET_EVENT_PASSWORD) {
      e.eventPassword = "Password is incorrect. Please enter the admin password.";
    }

    return e;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    
    // PROPS CALLBACK: Calling props.onAdd callback with event data object
    // This sends data from child component back to parent component via props callback
    onAdd({
      name: form.name,
      description: form.description,
      participants: parseInt(form.participants, 10) || 0,
      date: form.date,
      time: form.time,
      venue: form.venue,
      conductedBy: form.conductedBy,
    });
    
    setForm(emptyForm);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="form-card">
      {success && (
        <div className="success-toast">
          <span>✅</span> Event added successfully!
        </div>
      )}

      <div className="form-row">
        <div className="form-group">
          <label>📌 Event Name</label>
          <input 
            name="name"
            placeholder="e.g. Hackathon 2026"
            value={form.name}
            onChange={handleChange}
            className={errors.name ? "error" : ""}
          />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>
        <div className="form-group">
          <label>🎓 Conducted By</label>
          <input
            name="conductedBy"
            placeholder="e.g. SCOPE, CSE Dept"
            value={form.conductedBy}
            onChange={handleChange}
            className={errors.conductedBy ? "error" : ""}
          />
          {errors.conductedBy && <span className="error-msg">{errors.conductedBy}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Event Description</label>
        <textarea
          name="description"
          placeholder="Describe your event..."
          value={form.description}
          onChange={handleChange}
          rows={3}
        />
      </div>

      <div className="form-group">
        <label>Admin Password</label>
        <input
          name="eventPassword"
          type="password"
          placeholder="Enter password to approve event"
          value={form.eventPassword}
          onChange={handleChange}
          className={errors.eventPassword ? "error" : ""}
        />
        {errors.eventPassword && <span className="error-msg">{errors.eventPassword}</span>}
      </div>

      <div className="form-row three-col">
        <div className="form-group">
          <label> Participants</label>
          <input
            name="participants"
            type="number"
            placeholder="Expected count"
            value={form.participants}
            onChange={handleChange}
            min="0"
          />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            className={errors.date ? "error" : ""}
          />
          {errors.date && <span className="error-msg">{errors.date}</span>}
        </div>
        <div className="form-group">
          <label>Time</label>
          <input 
            name="time"
            type="time"
            value={form.time}
            onChange={handleChange}
            className={errors.time ? "error" : ""}
          />
          {errors.time && <span className="error-msg">{errors.time}</span>}
        </div>
      </div>

      <div className="form-group">
        <label> Event Venue</label>
        <input
          name="venue"
          placeholder="e.g. Kamaraj Auditorium, AB1 Block"
          value={form.venue}
          onChange={handleChange}
          className={errors.venue ? "error" : ""}
        />
        {errors.venue && <span className="error-msg">{errors.venue}</span>}
      </div>

      <button className="submit-btn" onClick={handleSubmit}>
        <span>＋</span> Add Event to Campus Board
      </button>
    </div>
  );
}