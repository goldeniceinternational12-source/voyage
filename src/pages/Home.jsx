
import { ArrowRight, Globe2, ShieldCheck, Users } from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import DestinationGrid from "../components/DestinationGrid";
import destinations from "../data/destinations";

function Home() {
  const featuredDestinations = destinations.slice(0, 4);

  return (
    <>
      <Hero />
      <SearchBar />

      <section className="section-container home-destinations" id="destinations">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">EXPLORE THE WORLD</span>
            <h2>Popular destinations</h2>
            <p>
              Discover beautiful places in Nigeria and around the world.
              Find inspiration for your next adventure.
            </p>
          </div>

          <Link to="/destinations" className="text-link">
            View all destinations <ArrowRight size={18} />
          </Link>
        </div>

        <DestinationGrid destinations={featuredDestinations} />
      </section>

      <section className="why-section">
        <div className="why-container">
          <div className="why-image">
            <img
              src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1100&q=85"
              alt="Travellers exploring a beautiful destination"
              loading="lazy"
            />
          </div>

          <div className="why-content">
            <span className="section-eyebrow">THE VOYAGE EXPERIENCE</span>

            <h2>
              More than a trip.
              <span> It's an experience.</span>
            </h2>

            <p>
              Every journey tells a story. Voyage helps you discover
              remarkable places, learn about different cultures and prepare
              for memorable travel experiences.
            </p>

            <div className="benefit-list">
              <div className="benefit-item">
                <Globe2 />
                <div>
                  <h3>Amazing destinations</h3>
                  <p>Explore places across Nigeria and beyond.</p>
                </div>
              </div>

              <div className="benefit-item">
                <ShieldCheck />
                <div>
                  <h3>Useful travel information</h3>
                  <p>Discover attractions, travel tips and destination guides.</p>
                </div>
              </div>

              <div className="benefit-item">
                <Users />
                <div>
                  <h3>Memorable experiences</h3>
                  <p>Find inspiration for solo, family and group adventures.</p>
                </div>
              </div>
            </div>

            <Link to="/destinations" className="primary-button">
              Start Exploring <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <span>YOUR NEXT ADVENTURE STARTS HERE</span>
        <h2>Ready to discover somewhere extraordinary?</h2>
        <p>
          Find your dream destination and start putting together your next
          unforgettable journey.
        </p>
        <Link to="/plan-trip" className="cta-button">
          Plan My Trip <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}

export default Home;
