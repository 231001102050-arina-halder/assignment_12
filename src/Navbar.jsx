
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  ShoppingCart,
  UserRound,
  LogOut
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import { logout } from "./authSlice";
import { selectCartCount } from "./cartSelectors";

export default function Navbar() {

  const count = useSelector(selectCartCount);

  const { user, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const signOut = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <header className="navbar">

      <div className="nav-inner">

        <Link to="/" className="brand">
          <span className="brand-icon">
            <ShoppingBag size={21} />
          </span>
          Shop<span>Sphere</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>

          {isAuthenticated && (
            <NavLink to="/orders">
              My Orders
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">

          {isAuthenticated ? (
            <>
              <span className="welcome-user">
                <UserRound size={16} />
                {user?.name}
              </span>

              <button
                className="icon-button"
                onClick={signOut}
                title="Logout"
              >
                <LogOut size={19} />
              </button>
            </>
          ) : (
            <Link to="/login" className="login-link">
              <UserRound size={17} />
              Login
            </Link>
          )}

          <Link to="/cart" className="cart-link">
            <ShoppingCart size={20} />
            <span>Cart</span>
            <b>{count}</b>
          </Link>

        </div>
      </div>
    </header>
  );
}
