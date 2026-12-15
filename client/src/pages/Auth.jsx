import { useState } from 'react';
import { api } from '../api.js';

export default function Auth({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const body = Object.fromEntries(new FormData(e.target));
      onLogin(await api(`/auth/${isNew ? 'register' : 'login'}`, 'POST', body));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>{isNew ? 'Sign up' : 'Log in'} to report</h2>
      {isNew && <input name="name" placeholder="Name" required maxLength={50} />}
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" required minLength={8} />
      {error && <p className="error">{error}</p>}
      <button>{isNew ? 'Sign up' : 'Log in'}</button>
      <button type="button" className="link" onClick={() => setIsNew(!isNew)}>
        {isNew ? 'Have an account? Log in' : 'New here? Sign up'}
      </button>
    </form>
  );
}
