'use client';

import { useEffect, useState } from 'react';

export default function ClientPublicPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const [result, setResult] = useState<string>('');

  useEffect(() => {
    const load = async () => {
      setStatus('loading');
      const response = await fetch('/api/me', {
        credentials: 'include'
      });
      const payload = await response.json().catch(() => ({ error: 'Request failed' }));
      if (!response.ok) {
        setResult(payload.error ?? 'Unauthorized');
        setStatus('done');
        return;
      }
      setResult(`Authenticated as ${payload.user.email}`);
      setStatus('done');
    };

    load().catch(() => {
      setResult('Request failed');
      setStatus('done');
    });
  }, []);

  return (
    <div className="card">
      <h1>Client-side Fetch (Public Page)</h1>
      <p>This page calls /api/me from a client component.</p>
      {status === 'loading' ? <p>Loading...</p> : null}
      {status === 'done' ? <div className="notice">{result}</div> : null}
    </div>
  );
}
