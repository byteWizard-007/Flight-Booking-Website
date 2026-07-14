export default function BookingModal({ flight, onClose, token }) {
  if (!flight) return null;

  function handleBook() {
    if (!token) {
      alert("⚠️ Please login to book.");
      return;
    }
    // In real app: call booking API
    alert(`✅ Booking confirmed for ${flight.airline} (${flight.from} → ${flight.to})`);
    onClose();
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card booking-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>🎫 Book Flight</h3>
          <button className="btn ghost" onClick={onClose}>✕</button>
        </div>

        <div className="flight-info">
          <div className="row">
            <div className="airline">🛩️ <strong>{flight.airline}</strong></div>
            <div className="badge">{flight.stops === 0 ? "Non-stop" : `${flight.stops} stop${flight.stops > 1 ? "s" : ""}`}</div>
          </div>

          <div className="route">
            <div className="from">
              <strong>{flight.from}</strong>
              <div className="muted">{flight.depart}</div>
            </div>
            <div className="arrow">→</div>
            <div className="to">
              <strong>{flight.to}</strong>
              <div className="muted">{flight.arrive}</div>
            </div>
          </div>

          <div className="meta">🕒 {Math.round(flight.duration)} min • 🪑 {flight.cabin}</div>
          <div className="price">₹{flight.price}</div>
        </div>

        <div className="modal-actions">
          <button className="btn primary" onClick={handleBook}>✅ Book Now</button>
          <button className="btn ghost" onClick={onClose}>❌ Cancel</button>
        </div>
      </div>
    </div>
  );
}
