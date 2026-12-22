
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import DestinationGrid from "../components/DestinationGrid";
import destinations from "../data/destinations";

function Destinations() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [region, setRegion] = useState(searchParams.get("region") || "All");

  const filteredDestinations = useMemo(() => {
    return destinations.filter((place) => {
      const matchesSearch =
        place.name.toLowerCase().includes(search.toLowerCase()) ||
        place.country.toLowerCase().includes(search.toLowerCase()) ||
        place.category.toLowerCase().includes(search.toLowerCase());

      const matchesRegion = region === "All" || place.region === region;

      return matchesSearch && matchesRegion;
    });
  }, [search, region]);

  const updateFilters = (newSearch, newRegion) => {
    const params = new URLSearchParams();

    if (newSearch.trim()) params.set("search", newSearch.trim());
    if (newRegion !== "All") params.set("region", newRegion);

    setSearchParams(params);
  };

  return (
    <main className="page-content">
      <section className="page-banner destinations-banner">
        <span>EXPLORE THE WORLD WITH VOYAGE</span>
        <h1>Discover your next destination.</h1>
        <p>
          From beautiful Nigerian locations to extraordinary international
          escapes, your next adventure awaits.
        </p>
      </section>

      <section className="section-container">
        <div className="destination-toolbar">
          <div className="destination-search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search destinations or countries..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                updateFilters(event.target.value, region);
              }}
            />
          </div>

          <div className="region-filter">
            <SlidersHorizontal size={18} />
            <select
              value={region}
              onChange={(event) => {
                setRegion(event.target.value);
                updateFilters(search, event.target.value);
              }}
            >
              <option value="All">All regions</option>
              <option value="Africa">Africa</option>
              <option value="Europe">Europe</option>
              <option value="Asia">Asia</option>
            </select>
          </div>
        </div>

        <div className="results-heading">
          <h2>Explore destinations</h2>
          <span>{filteredDestinations.length} places found</span>
        </div>

        <DestinationGrid destinations={filteredDestinations} />
      </section>
    </main>
  );
}

export default Destinations;
