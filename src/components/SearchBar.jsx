
import { useState } from "react";
import { CalendarDays, MapPin, Search, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const navigate = useNavigate();

  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("2");

  const handleSearch = (event) => {
    event.preventDefault();

    const params = new URLSearchParams();

    if (destination.trim()) {
      params.set("search", destination.trim());
    }

    if (date) {
      params.set("date", date);
    }

    params.set("travellers", travellers);

    navigate(`/destinations?${params.toString()}`);
  };

  return (
    <section className="search-section">
      <form className="search-panel" onSubmit={handleSearch}>
        <div className="search-field">
          <label>
            <MapPin size={17} /> Destination
          </label>
          <input
            type="text"
            placeholder="Where do you want to go?"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          />
        </div>

        <div className="search-field">
          <label>
            <CalendarDays size={17} /> Travel date
          </label>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>

        <div className="search-field">
          <label>
            <Users size={17} /> Travellers
          </label>
          <select
            value={travellers}
            onChange={(event) => setTravellers(event.target.value)}
          >
            <option value="1">1 Traveller</option>
            <option value="2">2 Travellers</option>
            <option value="3">3 Travellers</option>
            <option value="4">4 Travellers</option>
            <option value="5">5+ Travellers</option>
          </select>
        </div>

        <button type="submit" className="search-button">
          <Search size={19} /> Search
        </button>
      </form>
    </section>
  );
}

export default SearchBar;
