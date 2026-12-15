import { useState } from "react";
import { items } from "../data/items";
import ItemCard from "../components/ItemCard";

function ItemsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = items.filter((item) => {
    if (!trimmedQuery) return true;
    return (
      item.name.toLowerCase().includes(trimmedQuery) ||
      item.country.toLowerCase().includes(trimmedQuery) ||
      item.role.toLowerCase().includes(trimmedQuery) ||
      item.notableTeams.toLowerCase().includes(trimmedQuery)
    );
  });

  return (
    <section className="page items-page">
      <h1>Cricketers</h1>

      <div className="search-box">
        <label htmlFor="player-search">Search players</label>
        <input
          id="player-search"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name, country, role, or team..."
        />
      </div>

      <p className="count-line">
        Showing {filteredItems.length} of {items.length}
      </p>

      {filteredItems.length === 0 ? (
        <p className="empty-message">
          No cricketers match &ldquo;{searchQuery.trim()}&rdquo;. Try another
          search.
        </p>
      ) : (
        <div className="items-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ItemsPage;