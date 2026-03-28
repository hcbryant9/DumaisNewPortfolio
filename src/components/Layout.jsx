import { Link } from "react-router-dom";

export default function Layout({ children, showBackLink = true }) {
  return (
    <div className="page-shell">
      {showBackLink && (
        <Link to="/" className="back-link">
          ← Back to index
        </Link>
      )}
      {children}
    </div>
  );
}