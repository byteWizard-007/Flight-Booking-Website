import { useEffect, useMemo, useState } from "react";
import axios from "axios";

export default function FlightResults({ criteria, onSelect }) {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState("price_asc");
  const [stops, setStops] = useState("any");
  const [airline, setAirline] = useState("any");

  useEffect(() => {
    if (!criteria) {
      setFlights([]);
      return;
    }
    setLoading(true);
    // Example: replace with your API. If you don't have backend, we simulate.
    axios
      .get("http://localhost:5000/api/flights/search", { params: criteria })
      .then((res) => setFlights(res.data || []))
      .catch(() => {
        // fallback demo data
        setFlights([
          {
            id: "f1",
            airline: "IndiGo",
            from: criteria.from,
            to: criteria.to,
            depart: "06:30",
            arrive: "08:40",
            duration: 130,
            cabin: criteria.cabin,
            price: 4200,
            stops: 0,
          },
          {
            id: "f2",
            airline: "Air India",
            from: criteria.from,
            to: criteria.to,
            depart: "09:00",
            arrive: "12:00",
            duration: 180,
            cabin: criteria.cabin,
            price: 5400,
            stops: 1,
          },
        ]);
      })
      .finally(() => setLoading(false));
  }, [criteria]);

  const filtered = useMemo(() => {
    let data = [...flights];
    if (stops !== "any") {
      const map = { nonstop: 0, onestop: 1 };
      data = data.filter((f) => f.stops === map[stops]);
    }
    if (airline !== "any") {
      data = data.filter((f) => f.airline === airline);
    }
    switch (sort) {
      case "price_asc":
        data.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        data.sort((a, b) => b.price - a.price);
        break;
      case "duration_asc":
        data.sort((a, b) => a.duration - b.duration);
        break;
      case "depart_asc":
        data.sort((a, b) => (a.depart || "").localeCompare(b.depart || ""));
        break;
      default:
        break;
    }
    return data;
  }, [flights, sort, stops, airline]);

  return (
    <section className="results-section">
      <div className="results-header">
        <h3>🛫 Flight Results</h3>
        <div className="controls">
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="select-sm">
            <option value="price_asc">💸 Price ↑</option>
            <option value="price_desc">💸 Price ↓</option>
            <option value="duration_asc">⏱ Duration ↑</option>
            <option value="depart_asc">🕒 Depart ↑</option>
          </select>

          <select value={stops} onChange={(e) => setStops(e.target.value)} className="select-sm">
            <option value="any">Any stops</option>
            <option value="nonstop">Non-stop</option>
            <option value="onestop">One-stop</option>
          </select>

          <select value={airline} onChange={(e) => setAirline(e.target.value)} className="select-sm">
            <option value="any">Any airline</option>
            <option>IndiGo</option>
            <option>Air India</option>
            <option>Vistara</option>
            <option>SpiceJet</option>
          </select>
        </div>
      </div>

      {loading && <div className="muted kicker">⌛ Loading flights…</div>}
      {!loading && filtered.length === 0 && <div className="muted">😕 No flights found.</div>}

      <div className="cards-grid">
        {filtered.map((f) => (
          <div className="flight-card" key={f.id} onClick={() => onSelect(f)}>
            <div className="card-top">
              <div className="airline">{f.airline}</div>
              <div className="badge">{f.stops === 0 ? "Non-stop" : `${f.stops} stop`}</div>
            </div>

            <div className="route">
              <div className="place">
                <strong>{f.from}</strong>
                <div className="muted small">{f.depart}</div>
              </div>

              <div className="arrow">→</div>

              <div className="place">
                <strong>{f.to}</strong>
                <div className="muted small">{f.arrive}</div>
              </div>
            </div>

            <div className="meta">
              <div>🕒 {Math.round(f.duration)} min</div>
              <div>🪑 {f.cabin}</div>
            </div>

            <div className="card-bottom">
              <div className="price">₹{f.price}</div>
              <button className="btn small" onClick={(e) => { e.stopPropagation(); onSelect(f); }}>🎟️ Book</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
