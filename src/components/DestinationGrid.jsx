
import DestinationCard from "./DestinationCard";

function DestinationGrid({ destinations }) {
  if (!destinations || destinations.length === 0) {
    return (
      <div className="empty-results">
        <h3>No destinations found</h3>
        <p>Try another destination or search term.</p>
      </div>
    );
  }

  return (
    <div className="destination-grid">
      {destinations.map((destination) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
        />
      ))}
    </div>
  );
}

export default DestinationGrid;
