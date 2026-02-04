import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>AI SOFT</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </div>
  );
}

export default Navbar;
