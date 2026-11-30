import { Link } from "react-router-dom"
import "../css/Navbar.css"
 
function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">OSHOE.</Link>
 
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/Services">Services</Link>
        <Link to="/Gallery">Gallery</Link>
        <Link to="/Contact">Contact Us</Link>
      </div>
    </nav>
  )
}
 
export default Navbar
 
