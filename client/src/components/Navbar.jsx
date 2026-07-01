import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinkClasses = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
  }`;

const Navbar = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-lg font-bold text-white">
          AI Mock Interviewer
        </Link>
        {auth?.token && (
          <div className="flex items-center gap-2">
            <NavLink to="/dashboard" className={navLinkClasses}>
              Dashboard
            </NavLink>
            <NavLink to="/start-interview" className={navLinkClasses}>
              Start Interview
            </NavLink>
            <NavLink to="/history" className={navLinkClasses}>
              History
            </NavLink>
            <NavLink to="/resume-parser" className={navLinkClasses}>
              Resume Parser
            </NavLink>
            <button type="button" onClick={handleLogout} className="button-secondary">
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
