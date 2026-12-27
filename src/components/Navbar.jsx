import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({ favorites, user, setUser }) {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      {/* Sayt logotipi */}
      <NavLink to="/" className="navbar-logo">
        BlogSpace.
      </NavLink>

      {/* Navigatsiya havolalari */}
      <div className="navbar-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/articles">Articles</NavLink>
        <NavLink to="/favorites">
          <span className="navbar-link-text">♡ Favorites</span>
          <span className="favorites-count">{favorites.length}</span>
        </NavLink>

        {user ? (
          <>
            <NavLink to="/profile">{user.username}</NavLink>
            <NavLink to="/settings">Settings</NavLink>
            <NavLink to="/new-article">Write Article</NavLink>

            <button
              onClick={() => {
                localStorage.removeItem("token");
                setUser(null);
                navigate("/");
              }}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/sign-in">Sign in</NavLink>
            <NavLink to="/sign-up">Sign up</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
