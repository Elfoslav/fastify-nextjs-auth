import { requireUser } from '../../../lib/requireUser';
import { fetchWithAuth } from '../../../lib/serverApi';

export default async function SecretPage() {
  await requireUser();
  const response = await fetchWithAuth('/api/projects');
  const data = response.ok ? await response.json() : { projects: [] };

  return (
    <div className="card">
      <h1>Protected Projects</h1>
      <ul>
        {data.projects.map((project: string) => (
          <li key={project}>{project}</li>
        ))}
      </ul>
    </div>
  );
}
