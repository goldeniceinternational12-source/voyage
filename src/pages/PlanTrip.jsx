
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Send } from "lucide-react";
import destinations from "../data/destinations";

function PlanTrip() {
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    destination: searchParams.get("destination") || "",
    departure: "",
    returnDate: "",
    travellers: "2",
    budget: "",
    accommodation: "Hotel",
    requests: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.returnDate < formData.departure) {
      alert("Your return date cannot be earlier than your departure date.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <main className="page-content">
      <section className="page-banner plan-banner">
        <span>LET'S MAKE IT HAPPEN</span>
        <h1>Plan your next adventure.</h1>
        <p>
          Tell us about your dream journey and organise your travel ideas
          with Voyage.
        </p>
      </section>

      <section className="plan-form-section">
        <div className="plan-intro">
          <span className="section-eyebrow">YOUR JOURNEY STARTS HERE</span>
          <h2>Let's plan something unforgettable.</h2>
          <p>
            Complete the details below to put together your travel plan.
          </p>
        </div>

        {submitted ? (
          <div className="success-message">
            <CheckCircle2 size={55} />
            <h2>Your trip plan has been recorded!</h2>
            <p>
              Thank you, {formData.name}. Your travel details are displayed
              below. This demonstration form does not send a booking or email.
            </p>

            <div className="submission-summary">
              <p><strong>Destination:</strong> {formData.destination}</p>
              <p><strong>Departure:</strong> {formData.departure}</p>
              <p><strong>Return:</strong> {formData.returnDate}</p>
              <p><strong>Travellers:</strong> {formData.travellers}</p>
            </div>

            <button
              className="primary-button"
              onClick={() => setSubmitted(false)}
            >
              Edit my travel plan
            </button>
          </div>
        ) : (
          <form className="plan-form" onSubmit={handleSubmit}>
            <h3>Personal information</h3>

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="name">Full name *</label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <h3>Travel information</h3>

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="destination">Destination *</label>
                <select
                  id="destination"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a destination</option>
                  {destinations.map((place) => (
                    <option key={place.id} value={place.name}>
                      {place.name}, {place.country}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="travellers">Number of travellers *</label>
                <select
                  id="travellers"
                  name="travellers"
                  value={formData.travellers}
                  onChange={handleChange}
                  required
                >
                  <option value="1">1 Traveller</option>
                  <option value="2">2 Travellers</option>
                  <option value="3">3 Travellers</option>
                  <option value="4">4 Travellers</option>
                  <option value="5">5 Travellers</option>
                  <option value="6+">6 or more</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="departure">Departure date *</label>
                <input
                  id="departure"
                  type="date"
                  name="departure"
                  min={new Date().toISOString().split("T")[0]}
                  value={formData.departure}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="returnDate">Return date *</label>
                <input
                  id="returnDate"
                  type="date"
                  name="returnDate"
                  min={formData.departure || new Date().toISOString().split("T")[0]}
                  value={formData.returnDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="budget">Estimated budget</label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                >
                  <option value="">Select your budget</option>
                  <option value="Under $500">Under $500</option>
                  <option value="$500 - $1,000">$500 - $1,000</option>
                  <option value="$1,000 - $2,000">$1,000 - $2,000</option>
                  <option value="$2,000 - $5,000">$2,000 - $5,000</option>
                  <option value="Above $5,000">Above $5,000</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="accommodation">Accommodation preference</label>
                <select
                  id="accommodation"
                  name="accommodation"
                  value={formData.accommodation}
                  onChange={handleChange}
                >
                  <option value="Hotel">Hotel</option>
                  <option value="Luxury resort">Luxury resort</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Guest house">Guest house</option>
                  <option value="No preference">No preference</option>
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="requests">Additional requests</label>
              <textarea
                id="requests"
                name="requests"
                rows="5"
                value={formData.requests}
                onChange={handleChange}
                placeholder="Tell us more about the experience you want..."
              />
            </div>

            <button type="submit" className="primary-button submit-plan-button">
              Submit Travel Plan <Send size={18} />
            </button>

            <p className="form-note">
              This is currently a frontend demonstration. Your information
              is not transmitted or stored on a server.
            </p>
          </form>
        )}
      </section>
    </main>
  );
}

export default PlanTrip;
