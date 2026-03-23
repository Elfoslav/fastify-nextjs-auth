'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [csrfToken, setCsrfToken] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadCsrf = async () => {
      const response = await fetch('/api/csrf', { credentials: 'include' });
      const data = await response.json();
      setCsrfToken(data.csrfToken);
    };

    loadCsrf().catch(() => {
      setError('Unable to load CSRF token.');
    });
  }, []);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const response = await fetch('/api/register', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-csrf-token': csrfToken
      },
      credentials: 'include',
      body: JSON.stringify({ name: name || undefined, email, password })
    });

    setLoading(false);

    if (!response.ok) {
      const data = await response.json().catch(() => ({ error: 'Registration failed' }));
      setError(data.error ?? 'Registration failed');
      return;
    }

    router.push('/dashboard');
  };

  return (
    <div className="card">
      <h1>Register</h1>
      <form className="form" onSubmit={onSubmit}>
        <div>
          <label htmlFor="name">Name (optional)</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password (min 12 chars)</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={12}
          />
        </div>
        {error ? <div className="error">{error}</div> : null}
        <button type="submit" disabled={loading}>
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>
    </div>
  );
}
