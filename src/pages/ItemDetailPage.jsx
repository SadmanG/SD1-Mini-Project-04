import { Link, useParams } from "react-router-dom";
import { items } from "../data/items";

function ItemDetailPage() {
  const { id } = useParams();
  const numericId = Number(id);
  const player = items.find((item) => item.id === numericId);

  if (!player) {
    return (
      <section className="page detail-page">
        <h1>Player Not Found</h1>
        <p className="error-message">
          No cricketer exists with ID &ldquo;{id}&rdquo;.
        </p>
        <Link to="/items" className="btn-back">
          Back to All Players
        </Link>
      </section>
    );
  }

  return (
    <section className="page detail-page">
      <h1>{player.name}</h1>
      <dl className="detail-list">
        <div>
          <dt>Country</dt>
          <dd>{player.country}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{player.role}</dd>
        </div>
        <div>
          <dt>Notable Teams</dt>
          <dd>{player.notableTeams}</dd>
        </div>
        <div>
          <dt>Facts/Highlight</dt>
          <dd>{player.highlight}</dd>
        </div>
      </dl>
      <Link to="/items" className="btn-back">
        Back to All Players
      </Link>
    </section>
  );
}

export default ItemDetailPage;