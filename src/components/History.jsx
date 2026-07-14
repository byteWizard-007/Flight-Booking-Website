import { useEffect, useState } from "react";
import axios from "axios";

export default function History({ token }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return setBookings([]);
    setLoading(true);
    axios.get("http://localhost:5000/api/bookings", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => setBookings(res.data || []))
      .catch(() => {
        // demo fallback
        setBookings([
          { id: "b1", airline: "IndiGo", from: "CJB", to: "DEL", date: "2025-12-05", cabin: "Economy", price: 4200 },
        ]);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const isPast = (d) => new Date(d) < new Date();

  return (
    <div className="card history-card">
      <h3>🧳 Booking History</h3>

      {!token && <div className="muted kicker">🔐 Please login to see your bookings.</div>}
      {token && loading && <div className="muted">⌛ Loading bookings…</div>}
      {token && !loading && bookings.length === 0 && <div className="muted">📭 No bookings yet.</div>}

      {token && bookings.length > 0 && (
        <ul className="history-list">
          {bookings.map((b) => (
            <li key={b.id} className="history-item">
              <div className="left">
                <div className="airline">{b.airline}</div>
                <div className="route"><strong>{b.from}</strong> → <strong>{b.to}</strong></div>
                <div className="muted small">📅 {b.date} • 🪑 {b.cabin}</div>
              </div>
              <div className="right">
                <div className={`status ${isPast(b.date) ? "past" : "upcoming"}`}>{isPast(b.date) ? "Completed" : "Upcoming"}</div>
                <div className="price">₹{b.price}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
