import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Sayt logotipi */}
      <NavLink to="/" className="navbar-logo">
        BlogSpace.
      </NavLink>

      {/* Navigatsiya havolalari */}
      <div className="navbar-links">
        <NavLink to="/" end >Home</NavLink>
        <NavLink to="/articles">Articles</NavLink>
        <NavLink to="/favorites">♡ Favorites</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;