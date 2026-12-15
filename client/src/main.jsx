import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import Auth from './pages/Auth.jsx';
import ReportForm from './pages/ReportForm.jsx';
import Reports from './pages/Reports.jsx';
import './style.css';

function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));
  const [version, setVersion] = useState(0);

  const login = ({ token, user }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <>
      <nav>
        <strong>🛡️ ScamShield</strong>
        {user && <button className="ghost" onClick={logout}>Log out ({user.name})</button>}
      </nav>
      {user ? (
        <main className="dashboard">
          <ReportForm onAdded={() => setVersion(version + 1)} />
          <Reports user={user} version={version} />
        </main>
      ) : (
        <main className="landing">
          <div>
            <h1>Spot the scam <span>before it spots you.</span></h1>
            <p>Check phone numbers, UPI IDs, links and emails reported by the community.</p>
            <ul>
              <li>🔍 Search reported scams</li>
              <li>🚩 Report what happened to you</li>
              <li>✅ See what admins have verified</li>
            </ul>
          </div>
          <Auth onLogin={login} />
        </main>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
