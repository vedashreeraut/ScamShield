import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function Reports({ user, version }) {
  const [query, setQuery] = useState('');
  const [reports, setReports] = useState(null);
  const [stats, setStats] = useState({});
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setReports(await api(`/reports?q=${encodeURIComponent(query)}`));
      setStats(await api('/reports/stats'));
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [query, version]);

  const act = async (path, method, body) => {
    try {
      await api(path, method, body);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <div className="stats">
        {['verified', 'pending', 'rejected'].map((status) => (
          <div key={status} className="card">
            <b className={status}>{stats[status] || 0}</b>
            <small>{status}</small>
          </div>
        ))}
      </div>
      <input
        placeholder="🔍 Search a number, UPI ID, link or email"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {error && <p className="error">{error}</p>}
      {!reports && !error && <p>Loading…</p>}
      {reports?.length === 0 && <p>No reports found. That does not guarantee it is safe.</p>}
      {reports?.map((r) => (
        <article key={r._id} className="card">
          <div className="row">
            <b>{r.value}</b>
            <span className={`badge ${r.status}`}>{r.status}</span>
          </div>
          <p>{r.description}</p>
          <small>{r.type} · by {r.author?.name} · {r.confirmations.length} confirmation(s)</small>
          <div>
            <button onClick={() => act(`/reports/${r._id}/confirm`, 'POST')}>Me too</button>
            {user.isAdmin && ['verified', 'rejected'].map((status) => (
              <button
                key={status}
                className="ghost"
                onClick={() => act(`/reports/${r._id}/status`, 'PATCH', { status })}
              >
                Mark {status}
              </button>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
