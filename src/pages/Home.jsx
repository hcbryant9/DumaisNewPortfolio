import { Link } from "react-router-dom";
import "../home.css"
const navItems = [
  {
    to: "/portfolio",
    label: "Portfolio",
    image: "/assets/images/gate-removebg-preview.png",
  },
  {
    to: "/contact",
    label: "Contact",
    image: "/assets/images/key2-removebg-preview.png",
  },
  {
    to: "/cv",
    label: "CV + Bio",
    image: "/assets/images/doll_isnet-anime.png",
  },
  {
    to: "/shop",
    label: "Shop",
    image: "/assets/images/shop-shell.png",
  },
];

export default function Home() {
  return (
    <div className="home-page">
      <header className="home-header">
        <Link to="/admin">
          <img
            src="/assets/images/new-signature.png"
            alt="Fiona Dumais Signature"
            className="signature-image"
            style={{ cursor: "pointer" }}
          />
        </Link>
      </header>

      <div className="button-grid">
        {navItems.map((item, index) => (
          <div key={item.to} className={`button-item item-${index + 1}`}>
            <Link to={item.to}>
              <img src={item.image} alt={item.label} />
            </Link>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}