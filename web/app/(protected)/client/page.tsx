'use client';

import { useEffect, useState } from 'react';

export default function ClientFetchPage() {
  const [data, setData] = useState<{ secret: string } | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      const response = await fetch('/api/secret', {
        credentials: 'include'
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({ error: 'Request failed' }));
        setError(payload.error ?? 'Request failed');
        setLoading(false);
        return;
      }

      const payload = await response.json();
      setData(payload);
      setLoading(false);
    };

    load().catch(() => {
      setError('Request failed');
      setLoading(false);
    });
  }, []);

  return (
    <div className="card">
      <h1>Client-side Fetch</h1>
      <p>This page uses a client component to fetch protected data.</p>
      {loading ? <p>Loading...</p> : null}
      {error ? <div className="error">{error}</div> : null}
      {data ? <div className="notice">{data.secret}</div> : null}
    </div>
  );
}
