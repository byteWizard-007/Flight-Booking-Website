import { useState } from "react";
import AuthBar from "./components/AuthBar";
import BookingModal from "./components/BookingModal";
import SearchForm from "./components/SearchForm";
import FlightResults from "./components/FlightResults";
import History from "./components/History";
import "./App.css";

export default function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [criteria, setCriteria] = useState(null);

  function openLogin() {
    setShowLogin(true);
  }

  function fakeLogin() {
    setToken("dummy-token");
    setUser({ name: "Siva", email: "siva@example.com" });
    setShowLogin(false);
  }

  function logout() {
    setToken(null);
    setUser(null);
  }

  return (
    <div className="app-root">
      <div className="container">
        <AuthBar
          token={token}
          setToken={setToken}
          user={user}
          setUser={setUser}
          onLoginClick={openLogin}
          onLogout={logout}
        />

        <main className="main-grid">
          <aside className="left-col">
            <SearchForm
              onSearch={(c) => {
                setCriteria(c);
                window.scrollTo({ top: 600, behavior: "smooth" });
              }}
            />

            <History token={token} />
          </aside>

          <section className="right-col">
            <FlightResults
              criteria={criteria}
              onSelect={(f) => setSelectedFlight(f)}
            />
          </section>
        </main>

        {/* Demo Login Modal */}
        {showLogin && !token && (
          <div className="modal-backdrop" onClick={() => setShowLogin(false)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h2>Login / Register</h2>
              <p className="muted">Demo login — click to sign in as Siva</p>
              <input className="input" placeholder="Email (demo)" defaultValue="siva@example.com" />
              <input className="input" placeholder="Password" type="password" />
              <div className="modal-actions">
                <button className="btn primary" onClick={fakeLogin}>
                  Login as Demo
                </button>
                <button className="btn ghost" onClick={() => setShowLogin(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Booking Modal */}
        {selectedFlight && (
          <BookingModal
            flight={selectedFlight}
            token={token}
            onClose={() => setSelectedFlight(null)}
          />
        )}
      </div>
    </div>
  );
}
