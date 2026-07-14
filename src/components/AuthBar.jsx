import { useEffect, useState } from "react";

export default function AuthBar({ token, setToken, user, setUser, onLoginClick, onLogout }) {
  const [timeOfDay, setTimeOfDay] = useState("");

  useEffect(() => {
    const hours = new Date().getHours();
    if (hours < 12) setTimeOfDay("Good Morning");
    else if (hours < 18) setTimeOfDay("Good Afternoon");
    else setTimeOfDay("Good Evening");
  }, []);

  function logoutLocal() {
    setToken && setToken(null);
    setUser && setUser(null);
    if (onLogout) onLogout();
  }

  return (
    <header className="auth-bar">
      <div className="brand">
        <div className="logo">✈︎ DeluGenie</div>
        <div className="tagline">Travel made smooth</div>
      </div>

      <div className="auth-area">
        {token ? (
          <>
            <div className="avatar" title={user?.email || ""}>
              {user?.name?.[0] || "U"}
            </div>
            <div className="user-info">
              <div className="greet">👋 {timeOfDay}, {user?.name}</div>
              <div className="muted">{user?.email}</div>
            </div>
            <button className="btn ghost ml" onClick={logoutLocal}>🚪 Logout</button>
          </>
        ) : (
          <button className="btn primary" onClick={onLoginClick}>🔐 Login / Register</button>
        )}
      </div>
    </header>
  );
}
