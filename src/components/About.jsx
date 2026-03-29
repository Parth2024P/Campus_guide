import { useEffect, useRef } from 'react'
import '../styles/About.css'

/**
 * About Component - Comprehensive project information page
 * 
 * This component demonstrates:
 * - COMPLEX ANIMATIONS: Multiple scroll-triggered animations on different elements
 * - PROPS not received: This is a top-level component with no props passed from parent
 * - HOOKS USAGE: useRef for element references, useEffect for animation listeners
 * - DESIGN SYSTEM: Creative blues and complementary colors with smooth transitions
 * 
 * ANIMATION FEATURES:
 * - Floating cards with scale and opacity animations
 * - Staggered fade-in effect for list items
 * - Parallax scrolling for hero section
 * - Color-gradient background animations
 * - Hover effects with 3D perspective transforms
 * 
 * @component
 * @returns {JSX.Element} About page with project information and animations
 */
export default function About() {
  const heroRef = useRef(null)
  const cardsRef = useRef(null)
  const statsRef = useRef(null)
  const featuresRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      // Hero parallax effect
      if (heroRef.current) {
        const scrollProgress = window.scrollY * 0.5
        heroRef.current.style.transform = `translateY(${scrollProgress}px)`
      }

      // Cards floating animation
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.info-card')
        cards.forEach((card, index) => {
          const rect = card.getBoundingClientRect()
          const scrollProgress = 1 - Math.min(rect.top / window.innerHeight, 1)
          const scale = 0.8 + scrollProgress * 0.2
          const yOffset = -scrollProgress * 50
          card.style.transform = `translateY(${yOffset}px) scale(${scale})`
          card.style.opacity = Math.min(1, scrollProgress + 0.2)
        })
      }

      // Stats counter animation
      if (statsRef.current) {
        const stats = statsRef.current.querySelectorAll('.stat-item')
        stats.forEach((stat) => {
          const rect = stat.getBoundingClientRect()
          const scrollProgress = 1 - Math.min(rect.top / window.innerHeight, 1)
          stat.style.opacity = Math.min(1, scrollProgress + 0.1)
          stat.style.transform = `translateY(${Math.max(-50 + scrollProgress * 50, -50)}px)`
        })
      }

      // Features staggered animation
      if (featuresRef.current) {
        const features = featuresRef.current.querySelectorAll('.feature-item')
        features.forEach((feature, index) => {
          const rect = feature.getBoundingClientRect()
          const scrollProgress = 1 - Math.min(rect.top / window.innerHeight, 1)
          const delay = index * 0.1
          const adjustedProgress = Math.max(scrollProgress - delay, 0)
          feature.style.opacity = Math.min(1, adjustedProgress + 0.2)
          feature.style.transform = `
            translateX(${index % 2 === 0 ? Math.max(-100 + adjustedProgress * 100, -100) : Math.min(100 - adjustedProgress * 100, 100)}px)
            rotateY(${adjustedProgress * 10}deg)
          `
        })
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="about-page">
      {/* Hero Section with Parallax */}
      <section className="about-hero" ref={heroRef}>
        <div className="hero-gradient"></div>
        <div className="hero-content">
          <h1 className="hero-title">Campus Guide</h1>
          <p className="hero-subtitle">Your Complete Campus Companion</p>
          <div className="animated-blob blob-1"></div>
          <div className="animated-blob blob-2"></div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="overview-section">
        <div className="section-container">
          <h2 className="section-title">Project Overview</h2>
          <p className="overview-text">
            Campus Guide is a comprehensive web application designed to streamline campus life for students. 
            Built with modern React and cutting-edge web technologies, it serves as a centralized hub for 
            discovering events, exploring dining options, collaborating with peers, and navigating campus efficiently.
          </p>
          <p className="overview-text">
            Our mission is to enhance the student experience by providing intelligent tools and seamless interfaces 
            that bring together all aspects of campus living—from academic collaboration to social activities to 
            practical navigation.
          </p>
        </div>
      </section>

      {/* Core Features with Cards */}
      <section className="features-section">
        <h2 className="section-title">Core Features</h2>
        <div className="cards-container" ref={cardsRef}>
          <div className="info-card feature-card">
            <div className="card-icon">📅</div>
            <h3>Event Management</h3>
            <p>
              Comprehensive event discovery and management system. Students can browse campus events, 
              view detailed information including date, time, venue, and conductor details. Add, update, 
              and delete events with real-time filtering and search capabilities powered by React hooks.
            </p>
          </div>

          <div className="info-card feature-card">
            <div className="card-icon">🍽️</div>
            <h3>Food Guide</h3>
            <p>
              Explore all campus dining options with ratings and descriptions. Add restaurant suggestions, 
              filter by category, and discover hidden gems on campus. Real-time updates ensure you always 
              have the latest information about your favorite eating spots.
            </p>
          </div>

          <div className="info-card feature-card">
            <div className="card-icon">🤝</div>
            <h3>Collaboration Hub</h3>
            <p>
              Connect with fellow students for projects, research, events, and internships. Browse collaboration 
              requests, filter by skills and interests, and build a network within your campus community. 
              Create meaningful connections that extend beyond the classroom.
            </p>
          </div>

          <div className="info-card feature-card">
            <div className="card-icon">🗺️</div>
            <h3>Smart Navigation</h3>
            <p>
              Advanced campus pathfinding powered by Dijkstra's algorithm. Discover the most efficient routes 
              between 35+ campus locations. Get walking time estimates and visual path representations to 
              navigate campus confidently and save time between classes.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="tech-section">
        <h2 className="section-title">Technology Stack</h2>
        <div className="tech-grid">
          <div className="tech-item">
            <span className="tech-badge">React 18+</span>
            <p>Modern component-based UI framework with hooks for state management</p>
          </div>
          <div className="tech-item">
            <span className="tech-badge">React Router v6</span>
            <p>Advanced routing system for seamless page navigation</p>
          </div>
          <div className="tech-item">
            <span className="tech-badge">Vite</span>
            <p>Next-generation build tool for lightning-fast development experience</p>
          </div>
          <div className="tech-item">
            <span className="tech-badge">CSS3</span>
            <p>Advanced styling with gradients, animations, and responsive design</p>
          </div>
          <div className="tech-item">
            <span className="tech-badge">JavaScript ES6+</span>
            <p>Modern JavaScript with arrow functions, destructuring, and spread operators</p>
          </div>
          <div className="tech-item">
            <span className="tech-badge">Dijkstra Algorithm</span>
            <p>Graph algorithm implementation for optimal pathfinding on campus</p>
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="stats-section" ref={statsRef}>
        <h2 className="section-title">By The Numbers</h2>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">6</div>
            <p>Feature Modules</p>
          </div>
          <div className="stat-item">
            <div className="stat-number">11</div>
            <p>React Components</p>
          </div>
          <div className="stat-item">
            <div className="stat-number">35+</div>
            <p>Campus Locations</p>
          </div>
          <div className="stat-item">
            <div className="stat-number">∞</div>
            <p>Possibilities</p>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="highlights-section" ref={featuresRef}>
        <h2 className="section-title">Key Highlights</h2>
        <div className="highlights-list">
          <div className="feature-item highlight">
            <div className="highlight-dot"></div>
            <h4>Smart State Management</h4>
            <p>
              Utilizes React hooks (useState, useRef, useEffect, useMemo) for efficient state management 
              and props drilling throughout the application. Parent components manage state and pass callbacks 
              as props to child components, establishing clear parent-child communication patterns.
            </p>
          </div>

          <div className="feature-item highlight">
            <div className="highlight-dot"></div>
            <h4>Props-Driven Architecture</h4>
            <p>
              Every component extensively uses props for data passing and callbacks. Props destructuring in function 
              parameters, props callbacks for parent updates, and props arrays passed to child components demonstrate 
              comprehensive React props patterns suitable for educational purposes.
            </p>
          </div>

          <div className="feature-item highlight">
            <div className="highlight-dot"></div>
            <h4>Creative UI Animations</h4>
            <p>
              Scroll-triggered animations, parallax effects, staggered transitions, and floating elements create 
              an engaging user experience. CSS transforms and will-change optimization ensure smooth 60fps animations 
              across all components and pages.
            </p>
          </div>

          <div className="feature-item highlight">
            <div className="highlight-dot"></div>
            <h4>Responsive Design</h4>
            <p>
              Mobile-first approach with media queries ensuring seamless experience across all devices. Flexbox and 
              grid layouts adapt intelligently to different screen sizes from mobile phones to desktop monitors.
            </p>
          </div>

          <div className="feature-item highlight">
            <div className="highlight-dot"></div>
            <h4>Advanced Algorithms</h4>
            <p>
              Dijkstra's algorithm implementation for optimal campus pathfinding. Search and filter algorithms for 
              events, food, and collaboration features. Memoization with useMemo for performance optimization.
            </p>
          </div>

          <div className="feature-item highlight">
            <div className="highlight-dot"></div>
            <h4>Scalable Architecture</h4>
            <p>
              Component-based modular structure allows for easy feature addition and maintenance. Clear separation 
              of concerns with separate components for forms, cards, lists, and pages. Extensible design ready for 
              backend integration.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Explore?</h2>
          <p>Dive into any feature and experience campus life in a whole new way.</p>
          <div className="cta-buttons">
            <a href="/events" className="cta-btn primary">Explore Events</a>
            <a href="/food" className="cta-btn secondary">Find Food</a>
          </div>
        </div>
        <div className="cta-blob blob-3"></div>
        <div className="cta-blob blob-4"></div>
      </section>
    </div>
  )
}
