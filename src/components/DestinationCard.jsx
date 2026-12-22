
import { ArrowUpRight, MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";

function DestinationCard({ destination }) {
  return (
    <article className="destination-card">
      <Link
        to={`/destinations/${destination.slug}`}
        className="destination-image-wrapper"
      >
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src =
              "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80";
          }}
        />

        <span className="destination-category">
          {destination.category}
        </span>

        <span className="destination-rating">
          <Star size={14} fill="currentColor" /> {destination.rating}
        </span>

        <span className="destination-arrow">
          <ArrowUpRight size={20} />
        </span>
      </Link>

      <div className="destination-card-content">
        <p className="destination-country">
          <MapPin size={14} /> {destination.country}
        </p>

        <Link to={`/destinations/${destination.slug}`}>
          <h3>{destination.name}</h3>
        </Link>

        <div className="destination-card-bottom">
          <div>
            <span className="price-caption">Estimated from</span>
            <p className="destination-price">
              {destination.price}
              <small> / person</small>
            </p>
          </div>

          <Link
            to={`/destinations/${destination.slug}`}
            className="card-explore-link"
          >
            Explore <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;
