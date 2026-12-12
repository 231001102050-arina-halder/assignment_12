
import { Link } from "react-router-dom";

export default function NotFound() {

  return (
    <main className="empty-state">

      <div className="not-found">
        404
      </div>

      <h1>This page wandered off.</h1>

      <p>
        Let's get you back to the good stuff.
      </p>

      <Link to="/" className="primary-button">
        Back to home
      </Link>

    </main>
  );
}
