import { useState } from 'react';
import { api } from '../api.js';

export default function ReportForm({ onAdded }) {
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;
    try {
      await api('/reports', 'POST', Object.fromEntries(new FormData(form)));
      form.reset();
      setError('');
      onAdded();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Report a scam</h2>
      <select name="type">
        <option value="phone">Phone</option>
        <option value="upi">UPI ID</option>
        <option value="url">Link</option>
        <option value="email">Email</option>
      </select>
      <input name="value" placeholder="Number / ID / link" required maxLength={200} />
      <textarea name="description" placeholder="What happened?" required minLength={10} maxLength={1000} />
      {error && <p className="error">{error}</p>}
      <button>Submit report</button>
    </form>
  );
}
