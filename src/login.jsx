
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { loginSuccess } from "./authSlice";

import {
  LockKeyhole,
  UserRound,
  Sparkles
} from "lucide-react";

export default function Login() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  const submit = (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    dispatch(
      loginSuccess({
        name: name.trim(),
        email: email.trim()
      })
    );

    navigate(
      location.state?.from || "/checkout",
      { replace: true }
    );
  };

  if (isAuthenticated) {
    return (
      <main className="empty-state">
        <h2>You are already signed in.</h2>
        <Link to="/" className="primary-button">
          Go shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="auth-page">

      <div className="auth-decoration">
        <span>✦</span>
        <span>♡</span>
        <span>✳</span>
      </div>

      <form className="auth-card" onSubmit={submit}>

        <div className="auth-icon">
          <Sparkles size={25} />
        </div>

        <span className="eyebrow purple">
          WELCOME TO SHOPSPHERE
        </span>

        <h1>
          Good to see <span>you.</span>
        </h1>

        <p>
          Sign in to continue your happy shopping journey.
        </p>

        <label>
          Your name

          <div className="input-with-icon">
            <UserRound size={17} />

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </div>
        </label>

        <label>
          Email address

          <div className="input-with-icon">
            <span>@</span>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
        </label>

        <label>
          Password

          <div className="input-with-icon">
            <LockKeyhole size={17} />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter demo password"
            />
          </div>
        </label>

        {error && (
          <p className="error-text">{error}</p>
        )}

        <button
          className="primary-button wide-button"
          type="submit"
        >
          Sign in →
        </button>

        <small className="demo-note">
          Demo authentication only.
          Any non-empty password works.
        </small>

      </form>
    </main>
  );
}
