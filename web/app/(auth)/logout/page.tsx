'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LogoutPage() {
  const router = useRouter();
  const [status, setStatus] = useState<'idle' | 'working' | 'done'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    const logout = async () => {
      setStatus('working');
      const csrfResponse = await fetch('/api/csrf', { credentials: 'include' });
      const csrfData = await csrfResponse.json();

      const response = await fetch('/api/logout', {
        method: 'POST',
        headers: {
          'x-csrf-token': csrfData.csrfToken
        },
        credentials: 'include'
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({ error: 'Logout failed' }));
        setError(data.error ?? 'Logout failed');
        setStatus('done');
        return;
      }

      setStatus('done');
      router.push('/login');
    };

    logout().catch(() => {
      setError('Logout failed');
      setStatus('done');
    });
  }, [router]);

  return (
    <div className="card">
      <h1>Logout</h1>
      {error ? <div className="error">{error}</div> : null}
      {status === 'working' ? <p>Signing you out...</p> : null}
      {status === 'done' && !error ? <p>You have been logged out.</p> : null}
    </div>
  );
}
