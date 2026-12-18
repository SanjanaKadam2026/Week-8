import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-bold"
      : "text-gray-700 hover:text-blue-600";

  return (
    <nav className="bg-white shadow-md px-6 py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          JobPortal
        </Link>

        <div className="flex gap-6">
          <NavLink to="/" className={linkStyle}>Home</NavLink>
          <NavLink to="/jobs" className={linkStyle}>Jobs</NavLink>
          <NavLink to="/about" className={linkStyle}>About</NavLink>
          <NavLink to="/apply" className={linkStyle}>Apply</NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;