'use client';

import { useEffect, useState } from 'react';

export default function ClientProjectsPage() {
  const [projects, setProjects] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      const response = await fetch('/api/projects', {
        credentials: 'include'
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({ error: 'Request failed' }));
        setError(payload.error ?? 'Request failed');
        setLoading(false);
        return;
      }

      const payload = await response.json();
      setProjects(payload.projects ?? []);
      setLoading(false);
    };

    load().catch(() => {
      setError('Request failed');
      setLoading(false);
    });
  }, []);

  return (
    <div className="card">
      <h1>Client-side Fetch (Projects)</h1>
      <p>Client component fetching protected list.</p>
      {loading ? <p>Loading...</p> : null}
      {error ? <div className="error">{error}</div> : null}
      {projects.length ? (
        <ul>
          {projects.map((project) => (
            <li key={project}>{project}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
