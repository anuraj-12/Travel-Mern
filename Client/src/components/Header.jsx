import { NavLink } from "react-router-dom";
import { useAuth } from "../store/Auth-Provider";
import "./navbar.css"

const Header = () => {
  const { isLogin } = useAuth();
  return (
    <header>
      <div >
        <span className="logo" >Travel </span>
      </div>

      <nav>
        <li>
          {" "}
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "text")}
          >
            Home{" "}
          </NavLink>{" "}
        </li>
        <li>
          {" "}
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "text")}
          >
            About{" "}
          </NavLink>{" "}
        </li>
        <li>
          {" "}
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "active" : "text")}
          >
            Contact
          </NavLink>{" "}
        </li>
      </nav>
      {isLogin ? (
        <NavLink
          to="/logout"
          className ="text"
        >
         Logout
        </NavLink>
      ) : (
        <NavLink
          to="/login"
          className='text'
        >
        Login
        </NavLink>
      )}
    </header>
  );
}

export default Header
