import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import Events from './components/Events'
import FoodGuide from './components/FoodGuide'
import CollabRequests from './components/CollabRequests'

function Home() {
  return (
    <main className="page-content">
      <h1>Campus Guide</h1>
      <p>Welcome to the campus guide. Use the navigation menu to explore.</p>
    </main>
  )
}

function About() {
  return (
    <main className="page-content">
      <h1>About</h1>
      <p>This app helps students navigate campus facilities, services, and events.</p>
    </main>
  )
}

function Contact() {
  return (
    <main className="page-content">
      <h1>Contact</h1>
      <p>Contact the campus support team by email: support@campusguide.example.com</p>
    </main>
  )
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/food" element={<FoodGuide />} />
        <Route path="/collab" element={<CollabRequests />} />
        <Route path="/events" element={<Events />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  )
}

export default App
