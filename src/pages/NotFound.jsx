import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page">
      <h1 className="h1">404</h1>
      <p className="hint">Page not found.</p>
      <Link to="/" className="btn btn--ghost">Go Home</Link>
    </section>
  );
}
