import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      {/* Bosh sahifaga o'tish */}
      <Link to="/">Home</Link>

      {/* Barcha maqolalar sahifasi */}
      <Link to="/articles">Articles</Link>

      {/* Sevimli maqolalar sahifasi */}
      <Link to="/favorites">Favorites</Link>
    </nav>
  );
}

export default Navbar;