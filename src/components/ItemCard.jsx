import { Link } from "react-router-dom";

function ItemCard({ item }) {
  return (
    <article className="item-card">
      <h2 className="item-name">{item.name}</h2>
      <p className="item-meta">
        <strong>Country:</strong> {item.country}
      </p>
      <p className="item-meta">
        <strong>Role:</strong> {item.role}
      </p>
      <p className="item-highlight">
        <strong>Teams:</strong> {item.notableTeams}
      </p>
      <Link to={`/items/${item.id}`} className="item-link">
        View Details
      </Link>
    </article>
  );
}

export default ItemCard;