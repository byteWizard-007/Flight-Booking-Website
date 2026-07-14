import { useState } from "react";

const airports = [
  { code: "CJB", name: "Coimbatore" },
  { code: "MAA", name: "Chennai" },
  { code: "BLR", name: "Bengaluru" },
  { code: "HYD", name: "Hyderabad" },
  { code: "DEL", name: "Delhi" },
  { code: "BOM", name: "Mumbai" },
  { code: "CCU", name: "Kolkata" },
  { code: "TRV", name: "Trivandrum" },
  { code: "GOI", name: "Goa" },
  { code: "PNQ", name: "Pune" },
  { code: "DXB", name: "Dubai" },
  { code: "SIN", name: "Singapore" },
  { code: "LHR", name: "London" },
  { code: "JFK", name: "New York" },
];

function tomorrowDateStr() {
  const t = new Date();
  t.setDate(t.getDate() + 1);
  const yyyy = t.getFullYear();
  const mm = String(t.getMonth() + 1).padStart(2, "0");
  const dd = String(t.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function SearchForm({ onSearch }) {
  const [from, setFrom] = useState("CJB");
  const [to, setTo] = useState("DEL");
  const [date, setDate] = useState(tomorrowDateStr());
  const [pax, setPax] = useState(1);
  const [cabin, setCabin] = useState("Economy");

  function submit(e) {
    e.preventDefault();
    if (from === to) return alert("Choose different From & To");
    onSearch && onSearch({ from, to, date, pax, cabin });
  }

  function swap() {
    setFrom(to);
    setTo(from);
  }

  return (
    <form className="card search-card" onSubmit={submit}>
      <h3>✈️ Search Flights</h3>

      <div className="grid-2">
        <div>
          <label className="kicker">From</label>
          <select value={from} onChange={(e) => setFrom(e.target.value)} className="select">
            {airports.map(a => <option key={a.code} value={a.code}>{a.name} ({a.code})</option>)}
          </select>
        </div>

        <div>
          <label className="kicker">To</label>
          <select value={to} onChange={(e) => setTo(e.target.value)} className="select">
            {airports.filter(a => a.code !== from).map(a => <option key={a.code} value={a.code}>{a.name} ({a.code})</option>)}
          </select>
        </div>

        <div>
          <label className="kicker">Date</label>
          <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} min={tomorrowDateStr()} />
        </div>

        <div>
          <label className="kicker">Passengers</label>
          <input className="input" type="number" min={1} max={9} value={pax} onChange={(e) => setPax(Number(e.target.value))} />
        </div>

        <div>
          <label className="kicker">Cabin</label>
          <select className="select" value={cabin} onChange={(e) => setCabin(e.target.value)}>
            <option>Economy</option>
            <option>Premium Economy</option>
            <option>Business</option>
          </select>
        </div>

        <div className="swap-wrap">
          <button type="button" className="btn ghost full" onClick={swap}>⇄ Swap</button>
        </div>
      </div>

      <div className="form-actions">
        <button className="btn primary" type="submit">🔍 Search</button>
      </div>
    </form>
  );
}
