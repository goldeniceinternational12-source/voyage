
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  Star,
} from "lucide-react";
import ImageCarousel from "../components/ImageCarousel";
import destinations from "../data/destinations";

function DestinationDetails() {
  const { slug } = useParams();

  const destination = destinations.find((place) => place.slug === slug);

  if (!destination) {
    return (
      <main className="not-found">
        <h1>Destination not found</h1>
        <p>We could not find the destination you requested.</p>
        <Link to="/destinations" className="primary-button">
          Back to destinations
        </Link>
      </main>
    );
  }

  return (
    <main className="details-page">
      <div className="details-breadcrumb">
        <Link to="/destinations">
          <ArrowLeft size={17} /> All destinations
        </Link>
        <span>/ {destination.name}</span>
      </div>

      <section className="details-heading">
        <div>
          <span className="section-eyebrow">{destination.category}</span>
          <h1>{destination.name}</h1>
          <p>
            <MapPin size={17} /> {destination.country}
          </p>
        </div>

        <div className="details-rating">
          <Star size={19} fill="currentColor" />
          {destination.rating}
        </div>
      </section>

      <section className="details-gallery">
        <ImageCarousel
          images={destination.gallery}
          title={destination.name}
        />
      </section>

      <div className="details-layout">
        <div className="details-main">
          <section className="details-section">
            <span className="section-eyebrow">ABOUT THIS DESTINATION</span>
            <h2>Discover {destination.name}</h2>
            <p>{destination.description}</p>
          </section>

          <section className="details-section">
            <span className="section-eyebrow">TOP EXPERIENCES</span>
            <h2>Places worth exploring</h2>

            <div className="attraction-grid">
              {destination.attractions.map((attraction, index) => (
                <div className="attraction-item" key={attraction}>
                  <span>0{index + 1}</span>
                  <strong>{attraction}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="details-section">
            <span className="section-eyebrow">TRAVEL SMART</span>
            <h2>Useful travel tips</h2>

            <ul className="travel-tips">
              {destination.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="details-sidebar">
          <div className="trip-info-card">
            <span className="section-eyebrow">PLAN YOUR EXPERIENCE</span>
            <h3>Trip information</h3>

            <div className="trip-info-row">
              <Clock size={19} />
              <div>
                <small>Suggested duration</small>
                <strong>{destination.duration}</strong>
              </div>
            </div>

            <div className="trip-info-row">
              <CalendarDays size={19} />
              <div>
                <small>Best time to visit</small>
                <strong>{destination.bestTime}</strong>
              </div>
            </div>

            <div className="trip-price">
              <small>Illustrative starting estimate</small>
              <strong>{destination.price}</strong>
              <span>Per person</span>
            </div>

            <Link
              to={`/plan-trip?destination=${encodeURIComponent(destination.name)}`}
              className="primary-button details-plan-button"
            >
              Plan This Trip <ArrowRight size={18} />
            </Link>

            <p className="price-disclaimer">
              Prices are illustrative and are not live booking quotations.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default DestinationDetails;
