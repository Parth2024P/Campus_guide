import './Navbar.css'

function Navbar() {
  return (
    <div className="navbar-container">
      <nav className="navbar">
        <ul className="navbar-links">
          <div className='nav_links'><li><a href="/">Home</a></li></div>
          <div className='nav_links'><li><a href="/about">About</a></li></div>
          <div className='nav_links'><li><a href="/contact">Contact</a></li></div>
        </ul>
      </nav>
    </div>
  )
}
 
export default Navbar