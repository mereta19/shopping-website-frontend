import { useContext } from "react";
import classes from "./Navbar.module.css";
import { Link, useMatch, useNavigate, useResolvedPath } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { logout as logoutApi } from "../../../services/apiAuthenticate";
import logo from "../../image/Logo_UEFA_Champions_League.png";
import AuthContext from "../../context/AuthProvider";
import { deleteUser } from "../../../services/apiUser";

function Navbar() {
  const { auth, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutApi(auth.token);
    } catch (error) {
      console.error("logout failed ", error);
    }

    logout();
    navigate("/login");
  };

  const handleDelete = async () => {
    try {
      await deleteUser(auth.userId, auth.token);
      logout();
      navigate("/login");
    } catch (error) {
      console.error("deleted user has failed ", error);
    }
  };

  return (
    <nav className={classes.nav}>
      <Link to="/" className={classes.siteTitle}>
        <img src={logo} alt="UEFA Logo" className={classes.logo} />
      </Link>
      <ul>
        {auth ? (
          <>
            <CustomLink to="/favoritePage">
              <FontAwesomeIcon icon={faHeart} />
            </CustomLink>
            <CustomLink to="/orderList">
              <FontAwesomeIcon icon={faShoppingCart} />
            </CustomLink>
            <button onClick={handleLogout} className={classes.btn}>
              Logout
            </button>
            <button onClick={handleDelete} className={classes.btn}>
              Delete My Account
            </button>
          </>
        ) : (
          <>
            <CustomLink to="/login">Login</CustomLink>
            <CustomLink to="/signup">SignUp</CustomLink>
          </>
        )}
      </ul>
    </nav>
  );
}

function CustomLink({ to, children, ...props }) {
  const resolvedPath = useResolvedPath(to);
  const isActive = useMatch({ path: resolvedPath.pathname, end: true });

  return (
    <li className={isActive ? classes.active : ""}>
      <Link to={to} {...props}>
        {children}
      </Link>
    </li>
  );
}

export default Navbar;
