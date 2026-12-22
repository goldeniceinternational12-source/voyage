
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-background" />

      <div className="hero-overlay" />

      <div className="hero-content">
        <span className="hero-badge">
          <Sparkles size={15} />
          YOUR NEXT GREAT ADVENTURE STARTS HERE
        </span>

        <h1>
          The world is
          <br />
          waiting for
          <span> your story.</span>
        </h1>

        <p>
          Discover extraordinary destinations, experience different cultures
          and create unforgettable memories. Your journey begins with Voyage.
        </p>

        <div className="hero-actions">
          <Link to="/destinations" className="primary-button">
            Explore Destinations <ArrowRight size={18} />
          </Link>

          <Link to="/plan-trip" className="outline-button">
            Plan Your Trip
          </Link>
        </div>

        <div className="hero-stats">
          <div>
            <strong>50+</strong>
            <span>Amazing destinations</span>
          </div>
          <div>
            <strong>20+</strong>
            <span>Countries to explore</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Adventure awaits</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
