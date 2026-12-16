import { Link } from "react-router-dom";
import { items } from "../data/items";

function HomePage() {
  return (
    <section className="page home-page">
      <h1>Iconic Cricketers Collection</h1>
      <p className="welcome-text">
        Welcome to my collection of favourite iconic cricketers. Explore their
        roles, teams and standout facts alongside memories.
      </p>
      <p className="collection-count">
        Total cricketers in collection: <strong>{items.length}</strong>
      </p>
      <Link to="/items" className="btn-primary">
        Browse All Players
      </Link>
    </section>
  );
}

export default HomePage;