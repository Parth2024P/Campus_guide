import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import About from './components/About'
import Events from './components/Events'
import FoodGuide from './components/FoodGuide'
import CollabRequests from './components/CollabRequests'
import Navigator from './components/Navigator'

import { useEffect, useRef } from 'react'

function Home() {
  const quickAccessRef = useRef(null)
  const featuresRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
 
      if (quickAccessRef.current) {
        const cards = quickAccessRef.current.querySelectorAll('.access-card')
        cards.forEach((card, index) => {
          const rect = card.getBoundingClientRect()
          const scrollProgress = 1 - (rect.top / window.innerHeight)
          const translateX = -Math.min(scrollProgress * 150, 150) + (index * 20)
          card.style.transform = `translateX(${translateX}px)`
          card.style.opacity = Math.min(1, scrollProgress + 0.3)
        })
      }

      // Animate feature boxes
      if (featuresRef.current) {
        const features = featuresRef.current.querySelectorAll('.feature')
        features.forEach((feature, index) => {
          const rect = feature.getBoundingClientRect()
          const scrollProgress = 1 - (rect.top / window.innerHeight)
          const direction = index % 2 === 0 ? 1 : -1
          const translateX = Math.max(scrollProgress * 100 - 100, -100) * direction
          feature.style.transform = `translateX(${translateX}px)`
          feature.style.opacity = Math.min(1, scrollProgress + 0.2)
        })
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="home-page">
      <section className="home-hero">
        <h1>Campus Guide</h1>
        <p className="hero-tagline">Everything you need to navigate campus life—events, dining, collaboration, and navigation.</p>
      </section>

      {/* Quick Access Grid with Horizontal Scroll Animation */}
      <section className="quick-access-section" ref={quickAccessRef}>
        <div className="access-card events-access">
          <div className="access-icon">📅</div>
          <h3>Events</h3>
          <p>Discover campus events and activities</p>
        </div>
        <div className="access-card food-access">
          <div className="access-icon">🍽️</div>
          <h3>Food Guide</h3>
          <p>Explore dining options on campus</p>
        </div>
        <div className="access-card collab-access">
          <div className="access-icon">🤝</div>
          <h3>Collaborate</h3>
          <p>Find teammates for your projects</p>
        </div>
        <div className="access-card nav-access">
          <div className="access-icon">🗺️</div>
          <h3>Navigator</h3>
          <p>Find the shortest campus routes</p>
        </div>
      </section>

      {/* About Section with Alternating Horizontal Animation */}
      <section className="home-about">
        <h2>Why Campus Guide?</h2>
        <div className="about-features" ref={featuresRef}>
          <div className="feature">
            <h4>Centralized</h4>
            <p>All campus information in one place. No more scattered information across different platforms.</p>
          </div>
          <div className="feature">
            <h4>Smart Navigation</h4>
            <p>AI-powered pathfinding gets you to your destination efficiently, every time.</p>
          </div>
          <div className="feature">
            <h4>Community Driven</h4>
            <p>Connect with fellow students, collaborate on projects, and build lasting connections.</p>
          </div>
          <div className="feature">
            <h4>Always Updated</h4>
            <p>Real-time event listings and dining updates keep you in the loop constantly.</p>
          </div>
        </div>
      </section>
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
        <Route path="/navigator" element={<Navigator />} />
      </Routes>
    </Router>
  )
}

export default App
