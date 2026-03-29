import './Navbar.css'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div className="navbar-container">
      <nav className="navbar">
        <ul className="navbar-links">
          <li className='nav_links'>
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Home
            </NavLink>
          </li>
          <li className='nav_links'>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
              About
            </NavLink>
          </li>
          <li className='nav_links'>
            <NavLink to="/events" className={({ isActive }) => (isActive ? 'active' : '')}>
              Events
            </NavLink>
          </li>
          <li className='nav_links'>
            <NavLink to="/navigator" className={({ isActive }) => (isActive ? 'active' : '')}>
              Navigator
            </NavLink>
          </li>
          <li className='nav_links'>
            <NavLink to="/food" className={({ isActive }) => (isActive ? 'active' : '')}>
              Food
            </NavLink>
          </li>
          <li className='nav_links'>
            <NavLink to="/collab" className={({ isActive }) => (isActive ? 'active' : '')}>
              Collab
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  )
}
 
export default Navbar