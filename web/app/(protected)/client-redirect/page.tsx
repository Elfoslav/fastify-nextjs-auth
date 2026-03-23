'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ClientRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      const response = await fetch('/api/me', {
        credentials: 'include'
      });
      if (!response.ok) {
        router.push('/login');
        return;
      }
      router.push('/dashboard');
    };

    load().catch(() => {
      router.push('/login');
    });
  }, [router]);

  return (
    <div className="card">
      <h1>Client-side Redirect</h1>
      <p>Checking auth in the browser...</p>
    </div>
  );
}
